<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/phpmailer/src/PHPMailer.php';
require __DIR__ . '/phpmailer/src/SMTP.php';
require __DIR__ . '/phpmailer/src/Exception.php';

header('Content-Type: text/plain; charset=utf-8');

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
   exit("ERROR");
}

$name = $_POST['name'] ?? '';
$phone = $_POST['phone'] ?? '';
$message = $_POST['message'] ?? '';

$mail = new PHPMailer(true);

try {

   $mail->isSMTP();
   $mail->Host = 'smtp.spaceweb.ru';
   $mail->SMTPAuth = true;

   $mail->Username = 'admin@yashina-natalya.ru';
   $mail->Password = 'ПАРОЛЬ_ОТ_ПОЧТЫ';

   $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
   $mail->Port = 465;

   $mail->CharSet = 'UTF-8';
   $mail->isHTML(false);

$mail->setFrom('admin@yashina-natalya.ru', 'Site');

   // получатели
   $mail->addAddress('sergey-nv@mail.ru');
   $mail->addAddress('sergeynv08@gmail.com');
   $mail->addAddress('sonya5952@yandex.ru');
   $mail->addAddress('yashinanatalya33@gmail.com');
   $mail->addAddress('yashpro33@yandex.ru');

   $mail->Subject = 'Новая заявка с сайта';

   $mail->Body =
      "Имя: $name\n" .
      "Телефон: $phone\n" .
      "Сообщение: $message\n";

   $mail->send();

   echo "OK";

} catch (Exception $e) {
   echo "ERROR";
}