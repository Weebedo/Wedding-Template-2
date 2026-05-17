<?php
// ============================================================
//  submit.php — cPanel RSVP form handler
//  Used when rsvpBackend = "cpanel" in weddingConfig.js
//  Requires PHP mail() to be enabled on your cPanel host
//  (it is on virtually all shared hosting accounts)
// ============================================================

// ── Config ──────────────────────────────────────────────────
// Set this to the couple's email address
// (mirrors rsvpEmailRecipient in weddingConfig.js)
define('RECIPIENT_EMAIL', 'couple@email.com');
define('SENDER_NAME',     'Wedding RSVP');

// ── Security ────────────────────────────────────────────────
// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method Not Allowed');
}

// Basic rate-limit: one submission per IP per 60s via session
session_start();
$now = time();
$cooldown = 60; // seconds

if (isset($_SESSION['last_rsvp']) && ($now - $_SESSION['last_rsvp']) < $cooldown) {
    http_response_code(429);
    exit(json_encode(['error' => 'Please wait before submitting again.']));
}
$_SESSION['last_rsvp'] = $now;

// ── Sanitize inputs ──────────────────────────────────────────
function clean($val) {
    return htmlspecialchars(strip_tags(trim($val)), ENT_QUOTES, 'UTF-8');
}

$name       = clean($_POST['name']       ?? '');
$email      = clean($_POST['email']      ?? '');
$attendance = clean($_POST['attendance'] ?? '');
$couple     = clean($_POST['couple']     ?? '');
$date       = clean($_POST['date']       ?? '');

// ── Validate ─────────────────────────────────────────────────
if (empty($name) || empty($email) || empty($attendance)) {
    http_response_code(400);
    exit(json_encode(['error' => 'Missing required fields.']));
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    exit(json_encode(['error' => 'Invalid email address.']));
}

$allowed_attendance = ['just-me', 'plus-1', 'plus-2'];
if (!in_array($attendance, $allowed_attendance, true)) {
    http_response_code(400);
    exit(json_encode(['error' => 'Invalid attendance value.']));
}

// ── Build email ──────────────────────────────────────────────
$attendance_label = [
    'just-me' => 'Just themselves',
    'plus-1'  => 'With +1 guest',
    'plus-2'  => 'With +2 guests',
][$attendance];

$subject = "New RSVP from {$name} — {$couple} Wedding";

$body = "New RSVP received!\n\n"
      . "Name:       {$name}\n"
      . "Email:      {$email}\n"
      . "Attending:  {$attendance_label}\n"
      . "Wedding:    {$couple}\n"
      . "Date:       {$date}\n"
      . "\n--\nSent via wedding invitation website";

$headers = implode("\r\n", [
    "From: " . SENDER_NAME . " <noreply@" . ($_SERVER['HTTP_HOST'] ?? 'example.com') . ">",
    "Reply-To: {$email}",
    "Content-Type: text/plain; charset=UTF-8",
    "X-Mailer: PHP/" . PHP_VERSION,
]);

// ── Send ─────────────────────────────────────────────────────
$sent = mail(RECIPIENT_EMAIL, $subject, $body, $headers);

if ($sent) {
    http_response_code(200);
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Mail could not be sent. Please contact your host.']);
}
?>
