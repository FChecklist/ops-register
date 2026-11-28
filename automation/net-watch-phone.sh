#!/system/bin/sh
# net-watch-phone.sh: loops forever on the phone (nohup/setsid), checks every 15 min, no Claude needed.
# UP = Android reports the Wi-Fi network as VALIDATED (real internet). If down: set global proxy to boss laptop (127.0.0.1:3128 via adb reverse over USB),
# toggle Wi-Fi once, log to /sdcard/net-watch.log. If up: clear the proxy.
LOG=/sdcard/net-watch.log
isup() { dumpsys connectivity | grep "WIFI CONNECTED" | grep -q "&VALIDATED"; }
now() { date '+%Y-%m-%d %H:%M:%S'; }
while true; do
  if isup; then
    settings put global http_proxy :0
    echo "$(now) OK internet validated (direct, proxy cleared)" >> $LOG
  else
    settings put global http_proxy 127.0.0.1:3128
    echo "$(now) DOWN: boss proxy set, toggling wifi" >> $LOG
    svc wifi disable; sleep 4; svc wifi enable; sleep 30
    if isup; then settings put global http_proxy :0; echo "$(now) RECOVERED" >> $LOG
    else echo "$(now) still down (boss proxy active while USB cable + adb reverse are up)" >> $LOG; fi
  fi
  sleep 900
done
