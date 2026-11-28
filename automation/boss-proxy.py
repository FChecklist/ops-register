# Tiny HTTP/HTTPS (CONNECT) proxy on 127.0.0.1:3128. Lets partner laptop and phone use the boss laptop's internet
# through an ssh -R tunnel / adb reverse (no admin or firewall change needed). No logging of URLs, no auth (localhost only).
import socket, threading, select, sys
HOST, PORT = '127.0.0.1', 3128
def pipe(a, b):
    try:
        socks = [a, b]
        while True:
            r, _, x = select.select(socks, [], socks, 60)
            if x or not r: break
            for s in r:
                d = s.recv(65536)
                if not d: return
                (b if s is a else a).sendall(d)
    except Exception: pass
    finally:
        for s in (a, b):
            try: s.close()
            except Exception: pass
def handle(c):
    try:
        buf = b''
        while b'\r\n\r\n' not in buf:
            d = c.recv(65536)
            if not d: c.close(); return
            buf += d
        head, _, rest = buf.partition(b'\r\n\r\n')
        line = head.split(b'\r\n')[0].decode('latin1')
        m, target, _v = line.split(' ', 2)
        if m.upper() == 'CONNECT':
            h, _, p = target.rpartition(':')
            u = socket.create_connection((h, int(p)), timeout=15)
            c.sendall(b'HTTP/1.1 200 Connection established\r\n\r\n')
            if rest: u.sendall(rest)
        else:
            from urllib.parse import urlsplit
            s = urlsplit(target); h = s.hostname; p = s.port or 80
            path = (s.path or '/') + ('?' + s.query if s.query else '')
            u = socket.create_connection((h, p), timeout=15)
            hl = head.split(b'\r\n'); hl[0] = f'{m} {path} HTTP/1.1'.encode()
            hl = [x for x in hl if not x.lower().startswith(b'proxy-')]
            u.sendall(b'\r\n'.join(hl) + b'\r\n\r\n' + rest)
        pipe(c, u)
    except Exception:
        try: c.close()
        except Exception: pass
srv = socket.socket(); srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
srv.bind((HOST, PORT)); srv.listen(128)
while True:
    c, _ = srv.accept(); threading.Thread(target=handle, args=(c,), daemon=True).start()
