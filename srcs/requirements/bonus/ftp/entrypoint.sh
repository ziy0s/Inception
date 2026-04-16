#!/bin/bash
set -e

mkdir -p /var/run/vsftpd/empty

mkdir -p /var/www/html/

grep -qxF "/usr/sbin/nologin" /etc/shells || echo "/usr/sbin/nologin" >> /etc/shells

if ! id -u "$FTP_USER" &>/dev/null; then
    useradd -m -d /var/www/html -s /usr/sbin/nologin "$FTP_USER"
fi

echo "${FTP_USER}:${FTP_PASS}" | chpasswd

chown -R "$FTP_USER:$FTP_USER" /var/www/html/

exec vsftpd /etc/vsftpd/vsftpd.conf