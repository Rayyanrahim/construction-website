<?php
// Receives the contact form (POST /api/contact) and emails it with PHPMailer.
// The PHP twin of server/contact.js, for hosting that can't run Node.
// The mailbox settings come from a .env file kept one folder above the site (next to
// public_html, not inside it), where the web server never hands files out.
declare(strict_types=1);
ini_set('display_errors', '0');

use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/phpmailer/Exception.php';
require __DIR__ . '/phpmailer/PHPMailer.php';
require __DIR__ . '/phpmailer/SMTP.php';

const MAX_BODY = 20000;
const WINDOW = 3600;
const MAX_PER_VISITOR = 5;
const MAX_TOTAL = 60;

function reply(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body);
    exit;
}

// The settings in the .env file, by name. Quotes around a value are optional.
function settings(): array
{
    $text = (string) @file_get_contents(dirname(__DIR__, 2) . '/.env');
    $values = [];
    // Some Windows editors start a file with an invisible mark; skip it.
    foreach (preg_split('/\R/', (string) preg_replace('/^\xEF\xBB\xBF/', '', $text)) as $line) {
        if (!preg_match('/^\s*([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/', $line, $found)) continue;
        $values[$found[1]] = preg_match('/^(["\'])(.*)\1$/', $found[2], $quoted) ? $quoted[2] : $found[2];
    }
    return $values;
}

// Counts this request. Returns false when there were too many in the last hour.
function allowed(string $visitor): bool
{
    $file = @fopen(sys_get_temp_dir() . '/contact-form-' . md5(__DIR__) . '.json', 'c+');
    if (!$file || !flock($file, LOCK_EX)) {
        error_log('Contact form: the request counter could not be opened.');
        return true;
    }
    $recent = json_decode((string) stream_get_contents($file), true);
    $recent = array_values(array_filter(is_array($recent) ? $recent : [], fn($entry) => $entry[1] > time() - WINDOW));
    // Only a fingerprint of the visitor's address is stored.
    $id = hash('sha256', $visitor);
    $mine = array_filter($recent, fn($entry) => $entry[0] === $id);
    $ok = count($recent) < MAX_TOTAL && count($mine) < MAX_PER_VISITOR;
    if ($ok) {
        $recent[] = [$id, time()];
        ftruncate($file, 0);
        rewind($file);
        fwrite($file, json_encode($recent));
    }
    fclose($file);
    return $ok;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['error' => 'Method not allowed.']);
if (!str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) reply(415, ['error' => 'Unsupported request.']);

$raw = (string) file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if (strlen($raw) > MAX_BODY) reply(413, ['error' => 'The request could not be read.']);
$body = json_decode($raw, true);
if (!is_array($body)) reply(400, ['error' => 'The request could not be read.']);
// Hidden field that people never see. Bots fill it in, so pretend it worked.
if (!empty($body['website'])) reply(200, ['ok' => true]);

// The business name and address, the services and the form's limits, copied from src/data when packaging.
$site = require __DIR__ . '/site.php';

$data = [];
foreach ($site['limits'] as $key => $max) {
    $value = is_string($body[$key] ?? null) ? trim($body[$key]) : '';
    // Counts characters, not bytes, without needing the mbstring extension.
    if (preg_match_all('/./su', $value) > $max) reply(400, ['error' => 'One of the fields is too long.']);
    // Only the message may span several lines.
    $data[$key] = $key === 'message' ? $value : preg_replace('/[\r\n]+/', ' ', $value);
}
if ($data['name'] === '' || $data['phone'] === '' || $data['message'] === '') reply(400, ['error' => 'Please fill in your name, phone number, and message.']);
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) reply(400, ['error' => 'Please enter a valid email address.']);
if (!preg_match($site['zip'], $data['zip'])) reply(400, ['error' => 'Please enter a valid US ZIP code.']);

$env = settings();
if (empty($env['SMTP_HOST']) || empty($env['SMTP_USER']) || empty($env['SMTP_PASS'])) {
    error_log('Contact form: SMTP_HOST, SMTP_USER or SMTP_PASS is missing. They belong in a .env file one folder above the site. See .env.example.');
    reply(503, ['error' => 'Online requests are not available right now.']);
}

// Behind a hosting proxy, the last forwarded address is the one the proxy itself saw.
$forwarded = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '');
if (!allowed(trim(end($forwarded)) ?: $_SERVER['REMOTE_ADDR'])) reply(429, ['error' => 'Too many requests were sent. Please try again later.']);

$mail = new PHPMailer(true);
try {
    $local = $env['SMTP_HOST'] === '127.0.0.1';
    $mail->isSMTP();
    $mail->Host = $env['SMTP_HOST'];
    $mail->Port = (int) ($env['SMTP_PORT'] ?? 0) ?: 465;
    // Never send the mailbox password over an unencrypted connection.
    $mail->SMTPSecure = $local ? '' : ($mail->Port === 465 ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS);
    $mail->SMTPAutoTLS = !$local;
    $mail->SMTPAuth = true;
    $mail->Username = $env['SMTP_USER'];
    $mail->Password = $env['SMTP_PASS'];
    $mail->Timeout = 15;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->setFrom($env['SMTP_USER'], $site['name'] . ' website');
    $mail->addAddress(($env['CONTACT_TO'] ?? '') ?: $site['email']);
    // Pressing Reply in the inbox answers the customer.
    $mail->addReplyTo($data['email'], $data['name']);
    $mail->Subject = 'Service request from ' . $data['name'];
    $mail->Body = implode("\n", [
        'New service request from the website',
        '',
        'Name: ' . $data['name'],
        'Phone: ' . $data['phone'],
        'Email: ' . $data['email'],
        'ZIP code: ' . $data['zip'],
        'Property: ' . ($data['property'] ?: 'Not given'),
        'Service: ' . ($site['services'][$data['service']] ?? 'Help choosing a service'),
        '',
        $data['message'],
    ]);
    $mail->send();
} catch (Throwable $error) {
    error_log('Contact form: email failed. ' . $error->getMessage());
    reply(502, ['error' => 'Your request could not be sent.']);
}
reply(200, ['ok' => true]);
