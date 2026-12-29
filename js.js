(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const layer = $('#popupLayer');
  const messages = [
    ['SYSTEM WARNING', 'Windows son beyin hücresini yeniden başlatmak istiyor.'],
    ['WINDOWS 98', 'A critical amount of nonsense has been detected.'],
    ['SECURITY ALERT', 'Your browser has 47 tabs open. None of them are useful.'],
    ['PRINTER ERROR', 'Yazıcı belge yerine kendi biyografisini bastı.'],
    ['FATAL EXCEPTION', 'Reality.exe tried to divide by zero again.'],
    ['UPDATE FAILED', 'Your computer is now emotionally unavailable.']
  ];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  let dismissedOkCount = 0;
  let cascadeActive = false;

  function spawnPopup() {
    if (!layer || layer.children.length >= 7) return;
    const [title, message] = pick(messages);
    const popup = document.createElement('div');
    popup.className = 'mini-popup';
    const areaW = layer.clientWidth || innerWidth;
    const areaH = layer.clientHeight || innerHeight;
    popup.style.left = `${Math.max(8, Math.random() * Math.max(12, areaW - 255))}px`;
    popup.style.top = `${Math.max(70, Math.random() * Math.max(80, areaH - 180))}px`;

    const bar = document.createElement('div');
    bar.className = 'popup-bar';
    const label = document.createElement('b');
    label.textContent = title;
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'X';
    close.setAttribute('aria-label', 'Pencereyi kapat');
    bar.append(label, close);

    const text = document.createElement('p');
    text.textContent = message;
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'popup-action';
    action.textContent = 'OK, I GUESS';
    popup.append(bar, text, action);
    layer.append(popup);

    close.addEventListener('click', () => popup.remove());
    action.addEventListener('click', () => {
      popup.remove();
      if (cascadeActive) return;
      dismissedOkCount += 1;
      if (dismissedOkCount >= 10) {
        dismissedOkCount = 0;
        runWindowsErrorCascade();
      }
    });

    let drag = null;
    bar.addEventListener('pointerdown', event => {
      if (event.target.closest('button')) return;
      const rect = popup.getBoundingClientRect();
      drag = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      bar.setPointerCapture(event.pointerId);
    });
    bar.addEventListener('pointermove', event => {
      if (!drag) return;
      popup.style.left = `${Math.max(0, Math.min(areaW - popup.offsetWidth, event.clientX - layer.getBoundingClientRect().left - drag.x))}px`;
      popup.style.top = `${Math.max(0, Math.min(areaH - popup.offsetHeight, event.clientY - layer.getBoundingClientRect().top - drag.y))}px`;
    });
    bar.addEventListener('pointerup', () => { drag = null; });
    setTimeout(() => popup.remove(), 18000);
  }

  document.querySelectorAll('.window-close').forEach(button => {
    button.addEventListener('click', () => button.closest('.old-window')?.remove());
  });

  // A small in-page terminal easter egg. It never executes shell commands
  // or accesses the visitor's real filesystem.
  const consoleText = $('#consoleText');
  const terminalForm = $('#terminalForm');
  const terminalInput = $('#terminalCommand');
  const terminalOutput = $('#terminalOutput');
  const filesBackdrop = $('#filesBackdrop');
  const filesList = $('#filesList');
  const filesCurrentFolder = $('#filesCurrentFolder');
  const filesStatus = $('#filesStatus');
  const closeFilesButton = $('#closeFiles');
  const filesHomeButton = $('#filesHome');
  const filesAddress = $('#filesAddress');
  const filesSideDetails = $('#filesSideDetails');
  const filesBackButton = $('#filesBack');
  const filesForwardButton = $('#filesForward');
  const filesUpButton = $('#filesUp');
  const filesHistory = ['root'];
  let filesHistoryIndex = 0;

  const explorerFolders = {
    root: {
      label: 'Dosyalar', path: 'C:\\Documents and Settings\\Hasan\\Dosyalar',
      details: 'Dersler, ödevler ve önceki projeler arşivlendi.', parent: null,
      folders: [
        ['assets', 'assets'],
        ['school', 'Dersler ve Ödevler'],
        ['projects', 'Projeler']
      ],
      files: [
        ['index.html', 'HTML belgesi', '6,8 KB', '🌐', 'index.html'],
        ['css.css', 'CSS dosyası', '38,8 KB', '🎨', 'css.css'],
        ['js.js', 'JavaScript dosyası', '21,7 KB', 'JS', 'js.js'],
        ['README.txt', 'Metin belgesi', '1,9 KB', '📄', 'README.txt']
      ]
    },
    assets: {
      label: 'assets', path: 'C:\\Documents and Settings\\Hasan\\Dosyalar\\assets',
      details: 'Sitenin görsel ve video varlıkları.', parent: 'root',
      files: [
        ['background.mp4', 'Video dosyası', '9,9 MB', '🎞️', 'assets/background.mp4'],
        ['neon-throne-room.png', 'PNG görseli', '2,7 MB', '🖼️', 'assets/neon-throne-room.png']
      ]
    },
    school: {
      label: 'Dersler ve Ödevler', path: 'C:\\Documents and Settings\\Hasan\\Dosyalar\\Dersler ve Ödevler',
      details: 'Önceden yüklenen ders ve uygulama çalışmaları.', parent: 'root',
      folders: [['networking', 'Ağ ve Bilişim']]
    },
    networking: {
      label: 'Ağ ve Bilişim', path: 'C:\\Documents and Settings\\Hasan\\Dosyalar\\Dersler ve Ödevler\\Ağ ve Bilişim',
      details: 'Packet Tracer uygulama dosyası.', parent: 'school',
      files: [
        ['Use the ping Command - solved.pka', 'Packet Tracer etkinliği', '672 KB', '📦', 'assets/files/school/networking/Use the ping Command - solved.pka']
      ]
    },
    projects: {
      label: 'Projeler', path: 'C:\\Documents and Settings\\Hasan\\Dosyalar\\Projeler',
      details: 'Matematik, edebiyat ve yazılım projeleri.', parent: 'root',
      folders: [
        ['mathematics', 'Matematik Araştırmaları'],
        ['literature', 'Edebiyat Çalışmaları'],
        ['software', 'Yazılım Projeleri']
      ]
    },
    mathematics: {
      label: 'Matematik Araştırmaları', path: 'C:\\Documents and Settings\\Hasan\\Dosyalar\\Projeler\\Matematik Araştırmaları',
      details: 'PDF raporları, LaTeX kaynakları ve gönderim paketi.', parent: 'projects',
      files: [
        ['ikiz_asal_teoremi_guncel.pdf', 'PDF belgesi', '452 KB', '📕', 'assets/files/projects/mathematics/ikiz_asal_teoremi_guncel.pdf'],
        ['ikiz_asal_teoremi_guncel.tex', 'LaTeX kaynak dosyası', '38 KB', '📄', 'assets/files/projects/mathematics/ikiz_asal_teoremi_guncel.tex'],
        ['hermit_hurwitz_q8_torsor_son.pdf', 'PDF belgesi', '438 KB', '📕', 'assets/files/projects/mathematics/hermit_hurwitz_q8_torsor_son.pdf'],
        ['hermit_hurwitz_q8_torsor_son.tex', 'LaTeX kaynak dosyası', '39 KB', '📄', 'assets/files/projects/mathematics/hermit_hurwitz_q8_torsor_son.tex'],
        ['hermit_hurwitz_q8_submission_son.zip', 'ZIP arşivi', '460 KB', '📦', 'assets/files/projects/mathematics/hermit_hurwitz_q8_submission_son.zip']
      ]
    },
    literature: {
      label: 'Edebiyat Çalışmaları', path: 'C:\\Documents and Settings\\Hasan\\Dosyalar\\Projeler\\Edebiyat Çalışmaları',
      details: 'Roman son prova dosyası ve editör raporu.', parent: 'projects',
      files: [
        ['Kulun-Ikinci-Nushasi-Son-Prova.pdf', 'PDF belgesi', '1,1 MB', '📕', 'assets/files/projects/literature/Kulun-Ikinci-Nushasi-Son-Prova.pdf'],
        ['Kulun-Ikinci-Nushasi-Son-Prova.docx', 'Word belgesi', '165 KB', '📘', 'assets/files/projects/literature/Kulun-Ikinci-Nushasi-Son-Prova.docx'],
        ['Kulun-Ikinci-Nushasi-Editor-Raporu.pdf', 'PDF belgesi', '175 KB', '📕', 'assets/files/projects/literature/Kulun-Ikinci-Nushasi-Editor-Raporu.pdf'],
        ['Kulun-Ikinci-Nushasi-Editor-Raporu.docx', 'Word belgesi', '49 KB', '📘', 'assets/files/projects/literature/Kulun-Ikinci-Nushasi-Editor-Raporu.docx']
      ]
    },
    software: {
      label: 'Yazılım Projeleri', path: 'C:\\Documents and Settings\\Hasan\\Dosyalar\\Projeler\\Yazılım Projeleri',
      details: 'Windows için derlenmiş Dolmuş Yönetim uygulama paketi.', parent: 'projects',
      files: [
        ['DolmusYonetim-Windows.zip', 'ZIP uygulama paketi', '3,8 MB', '📦', 'assets/files/projects/software/DolmusYonetim-Windows.zip']
      ]
    }
  };

  const escapeExplorerText = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  function folderLabel(folder) {
    return explorerFolders[folder]?.label || 'Dosyalar';
  }

  function explorerFolderRow(key, label) {
    return `<button class="file-row folder-row" type="button" data-open-folder="${escapeExplorerText(key)}"><span class="file-name"><span class="file-icon">📁</span> ${escapeExplorerText(label)}</span><span>Dosya klasörü</span><span>—</span></button>`;
  }

  function explorerFileRow(file) {
    const [name, type, size, icon, href] = file;
    const url = escapeExplorerText(href);
    return `<a class="file-row file-download" href="${url}" download><span class="file-name"><span class="file-icon">${escapeExplorerText(icon)}</span> ${escapeExplorerText(name)}</span><span>${escapeExplorerText(type)}</span><span>${escapeExplorerText(size)}</span></a>`;
  }

  function updateFilesNavigation() {
    const current = filesHistory[filesHistoryIndex] || 'root';
    if (filesBackButton) filesBackButton.disabled = filesHistoryIndex <= 0;
    if (filesForwardButton) filesForwardButton.disabled = filesHistoryIndex >= filesHistory.length - 1;
    if (filesUpButton) filesUpButton.disabled = current === 'root';
  }

  function renderFilesFolder(folder) {
    if (!filesList || !filesCurrentFolder || !filesStatus) return;
    const data = explorerFolders[folder] || explorerFolders.root;
    filesCurrentFolder.textContent = data.label;
    if (filesAddress) filesAddress.textContent = data.path;
    if (filesSideDetails) filesSideDetails.textContent = data.details;
    const folderRows = (data.folders || []).map(([key, label]) => explorerFolderRow(key, label)).join('');
    const fileRows = (data.files || []).map(explorerFileRow).join('');
    filesList.innerHTML = folderRows + fileRows;
    const count = (data.folders || []).length + (data.files || []).length;
    filesStatus.innerHTML = `<span>${count} nesne</span><span>${escapeExplorerText(data.label)}</span>`;
    updateFilesNavigation();
  }

  function navigateFiles(folder) {
    if (!explorerFolders[folder]) return;
    if (filesHistory[filesHistoryIndex] === folder) {
      renderFilesFolder(folder);
      return;
    }
    filesHistory.splice(filesHistoryIndex + 1);
    filesHistory.push(folder);
    filesHistoryIndex = filesHistory.length - 1;
    renderFilesFolder(folder);
  }

  function openFilesFolder() {
    if (!filesBackdrop) return;
    filesHistory.splice(0, filesHistory.length, 'root');
    filesHistoryIndex = 0;
    renderFilesFolder('root');
    filesBackdrop.hidden = false;
    closeFilesButton?.focus();
    if (terminalOutput) terminalOutput.textContent = 'Windows Explorer açıldı: C:\\Documents and Settings\\Hasan\\Dosyalar';
    if (consoleText) consoleText.textContent = 'EXPLORER OPEN';
  }

  function closeFilesFolder() {
    if (!filesBackdrop) return;
    filesBackdrop.hidden = true;
    terminalInput?.focus();
    if (consoleText) consoleText.textContent = 'READY';
  }

  filesBackButton?.addEventListener('click', () => {
    if (filesHistoryIndex > 0) {
      filesHistoryIndex -= 1;
      renderFilesFolder(filesHistory[filesHistoryIndex]);
    }
  });
  filesForwardButton?.addEventListener('click', () => {
    if (filesHistoryIndex < filesHistory.length - 1) {
      filesHistoryIndex += 1;
      renderFilesFolder(filesHistory[filesHistoryIndex]);
    }
  });
  filesUpButton?.addEventListener('click', () => {
    const current = filesHistory[filesHistoryIndex] || 'root';
    const parent = explorerFolders[current]?.parent;
    if (parent) navigateFiles(parent);
  });

  // All terminal commands are local, fictional website interactions.
  const eventLayer = $('#eventLayer');
  const shutdownScreen = $('#shutdownScreen');
  const restartSession = $('#restartSession');
  let eventTimer = 0;

  function terminalPrint(message, status = 'READY') {
    if (terminalOutput) terminalOutput.textContent = message;
    if (consoleText) consoleText.textContent = status;
  }

  function runNuclearEvent() {
    if (!eventLayer || eventLayer.querySelector('.nuclear-event')) {
      terminalPrint('UYARI: Nükleer simülasyon zaten çalışıyor.', 'EVENT ACTIVE');
      return;
    }
    const event = document.createElement('div');
    event.className = 'nuclear-event';
    event.innerHTML = `
      <div class="nuke-flash"></div>
      <div class="nuke-warning"><span>WINDOWS XP SECURITY CENTER</span><b>NUCLEAR UPDATE READY</b><small>ÖNEMLİ GÜNCELLEME: DÜNYA.EXE</small></div>
      <div class="mushroom-cloud" aria-hidden="true"><i></i><span></span><b></b></div>
      <div class="nuke-shockwave"></div>
      <div class="nuke-caption">explorer.exe bu konuşmadan ayrıldı.</div>
      <button class="event-dismiss" type="button">TAMAM (GEÇMİŞ OLSUN)</button>`;
    eventLayer.append(event);
    event.querySelector('.event-dismiss')?.addEventListener('click', () => { event.remove(); document.body.classList.remove('nuclear-event-active'); });
    document.body.classList.add('nuclear-event-active');
    document.body.classList.add('nuke-shake');
    terminalPrint('DÜNYA.EXE yanıt vermiyor. Teknik destek: bir adet patates.', 'NUCLEAR UPDATE');
    window.setTimeout(() => document.body.classList.remove('nuke-shake'), 1400);
    window.setTimeout(() => { event.remove(); document.body.classList.remove('nuclear-event-active'); }, 10500);
  }

  function runDopamineEvent() {
    if (!eventLayer) return;
    eventLayer.querySelector('.dopamine-event')?.remove();
    const event = document.createElement('div');
    event.className = 'dopamine-event';
    event.innerHTML = `
      <div class="dopamine-card">
        <div class="dopamine-topline">WINDOWS XP // DONANIM EKLEME SİHİRBAZI</div>
        <div class="dopamine-syringe" aria-hidden="true"><i></i><span></span><b></b><em></em></div>
        <h2>DOPAMINE.EXE</h2>
        <p>Mutluluk güncellemesi yükleniyor. Lütfen tost makinesini kapatmayın.</p>
        <div class="dopamine-meter"><span></span></div>
        <strong>+999 MUTLULUK PUANI (ŞÜPHELİ)</strong>
        <small>Bu bir Windows XP shitpost simülasyonudur. Gerçek ilaç veya enjeksiyon yoktur.</small>
      </div>`;
    eventLayer.append(event);
    document.body.classList.add('dopamine-hit');
    terminalPrint('DOPAMINE.EXE kuruldu. Yan etki: masaüstüne anlamsız kısayollar geldi.', 'DOPAMINE +999');
    window.setTimeout(() => {
      event.remove();
      document.body.classList.remove('dopamine-hit');
    }, 6200);
  }

  function runWindowsErrorCascade() {
    if (!eventLayer || cascadeActive) return;
    cascadeActive = true;
    document.body.classList.add('error-cascade-active');

    const event = document.createElement('div');
    event.className = 'error-cascade-event';
    event.setAttribute('role', 'dialog');
    event.setAttribute('aria-modal', 'true');
    event.setAttribute('aria-label', 'Windows Error Cascade etkinliği');
    event.innerHTML = `
      <div class="cascade-event-caption">
        <div><strong>WINDOWS ERROR CASCADE</strong><span>10 adet "OK, I GUESS" onayı sisteme fazla geldi.</span></div>
        <button class="cascade-restore" type="button">MASAÜSTÜNÜ KURTAR</button>
      </div>`;

    const errors = [
      ['EXPLORER.EXE', 'Windows Explorer bir sorunla karşılaştı ve kapatılması gerekiyor.'],
      ['MATRIX.EXE', 'Geçersiz işlem: gerçeklik adresi 0x0000CAFE.'],
      ['BRAIN.EXE', 'Common sense modülü yanıt vermiyor.'],
      ['NOTEPAD.EXE', 'İstenen metin bulunamadı. Sistem hayal kırıklığına uğradı.'],
      ['WINLOGON.EXE', 'Kritik hata 0E: oturum fazla ciddiye alındı.'],
      ['TASKMGR.EXE', 'Görev yöneticisi kendi görevini unuttu.'],
      ['SOLITAIRE.EXE', 'Kartlar izinsiz tatile çıktı.'],
      ['SYSTEM32', 'Bu pencereyi kapatmak yeni üç pencere oluşturabilir. Şaka.'],
      ['REGEDIT.EXE', 'Kayıt defterinde 404 adet gereksiz karar bulundu.'],
      ['KERNEL.EXE', 'Çekirdek, bu kadar çok Tamam düğmesini kaldıramadı.']
    ];

    const bounds = eventLayer.getBoundingClientRect();
    const mobile = bounds.width < 520;
    const cardWidth = mobile ? Math.min(226, bounds.width - 20) : 270;
    const cardHeight = 126;

    errors.forEach(([title, message], index) => {
      const card = document.createElement('section');
      card.className = 'cascade-window';
      card.style.width = `${cardWidth}px`;
      card.style.left = `${Math.max(8, Math.min(12 + index * (mobile ? 15 : 27), bounds.width - cardWidth - 8))}px`;
      card.style.top = `${Math.max(62, Math.min(68 + index * (mobile ? 19 : 23), bounds.height - cardHeight - 8))}px`;
      card.style.zIndex = String(index + 2);
      card.style.setProperty('--cascade-delay', `${index * 55}ms`);
      card.innerHTML = `
        <div class="cascade-titlebar"><b>${title}</b><button class="cascade-x" type="button" aria-label="Kapat">×</button></div>
        <div class="cascade-body"><span class="cascade-error-icon" aria-hidden="true">!</span><p>${message}</p></div>
        <div class="cascade-footer"><button class="cascade-ok" type="button">Tamam</button></div>`;

      const closeCard = () => {
        card.remove();
        if (!event.querySelector('.cascade-window')) {
          event.remove();
          cascadeActive = false;
          document.body.classList.remove('error-cascade-active');
          terminalPrint('Windows Error Cascade kapatıldı. Masaüstü yeniden kullanılabilir.', 'DESKTOP RECOVERED');
          terminalInput?.focus();
        }
      };
      card.querySelector('.cascade-x')?.addEventListener('click', closeCard);
      card.querySelector('.cascade-ok')?.addEventListener('click', closeCard);
      event.append(card);
    });

    event.querySelector('.cascade-restore')?.addEventListener('click', () => {
      event.remove();
      cascadeActive = false;
      document.body.classList.remove('error-cascade-active');
      terminalPrint('Masaüstü kurtarıldı. Hata pencereleri zorla kapatıldı.', 'DESKTOP RECOVERED');
      terminalInput?.focus();
    });

    eventLayer.append(event);
    terminalPrint('10 kez TAMAM dedin. Windows bunu kişisel algıladı: 10 hata penceresi açıldı.', 'XP HAS STOPPED');
  }

  function runShutdown() {
    if (shutdownScreen) {
      shutdownScreen.hidden = false;
      document.body.classList.add('site-shutdown');
      terminalPrint('Oturum kapatılıyor... Tarayıcı sekmesi izin verirse kapatılacak.', 'SHUTTING DOWN');
      let remaining = 3;
      const message = $('#shutdownMessage');
      if (message) message.textContent = `Çekirdek ${remaining} saniye içinde durdurulacak.`;
      window.clearInterval(eventTimer);
      eventTimer = window.setInterval(() => {
        remaining -= 1;
        if (message) message.textContent = remaining > 0
          ? `Çekirdek ${remaining} saniye içinde durdurulacak.`
          : 'Sekme kapatma isteği gönderildi. Tarayıcı engellerse oturumu yeniden başlatabilirsin.';
        if (remaining <= 0) {
          window.clearInterval(eventTimer);
          // Browsers only allow scripts to close tabs that were opened by script.
          window.close();
        }
      }, 1000);
    }
  }

  restartSession?.addEventListener('click', () => {
    window.clearInterval(eventTimer);
    shutdownScreen.hidden = true;
    document.body.classList.remove('site-shutdown');
    terminalPrint('Oturum yeniden başlatıldı. Gerçek sistem durumunda değişiklik yapılmadı.', 'SESSION RESTORED');
    terminalInput?.focus();
  });

  terminalForm?.addEventListener('submit', event => {
    event.preventDefault();
    const rawCommand = (terminalInput?.value || '').trim();
    const command = rawCommand.replace(/\s+/g, ' ').toLowerCase();
    if (!command) return;

    const openFilesCommands = new Set([
      'xdg-open ~/dosyalar', 'cd ~/dosyalar', 'cd /home/hasan/dosyalar',
      'sudo xdg-open ~/dosyalar', 'sudo xdg-open /home/hasan/dosyalar',
      'explorer', 'explorer.exe', 'start dosyalar'
    ]);

    if (openFilesCommands.has(command)) {
      openFilesFolder();
    } else if (command === 'ls' || command === 'dir') {
      terminalPrint('assets/  index.html  css.css  js.js  README.txt', '5 ITEMS');
    } else if (command === 'pwd') {
      terminalPrint('/home/hasan/Dosyalar', 'WORKING DIRECTORY');
    } else if (command === 'whoami') {
      terminalPrint('hasan  (yetkiler: root değil, kaos seviyesi: gereksiz)', 'USER IDENTIFIED');
    } else if (command === 'neofetch' || command === 'fastfetch') {
      terminalPrint('HASAN-OS  //  Kernel: 6.6-chaos  //  Shell: bash  //  RAM: 404 MB  //  Uptime: fazla uzun  //  DE: Matrix XP', 'SYSTEM INFO');
    } else if (command === 'cat readme.txt') {
      terminalPrint('HASANTALHATETIK MATRIX BUILD. Bu terminal bir web simülasyonudur. Gerçek shell erişimi yoktur.', 'README.TXT');
    } else if (command === 'fortune') {
      terminalPrint('Kehanet: Her şeyi kontrol etmeye çalışırken, yanlışlıkla siteye yeni bir özellik ekledin.', 'FORTUNE COOKIE');
    } else if (command === 'ping 127.0.0.1') {
      terminalPrint('PING 127.0.0.1: 64 bytes · 0.03 ms\nPING 127.0.0.1: 64 bytes · 0.02 ms\nPING 127.0.0.1: 64 bytes · 0.04 ms\n4 packets transmitted, 4 received, 0% packet loss', 'PING // OK');
    } else if (command === 'cowsay') {
      terminalPrint('  __________________________\n < Matrix seni izliyor.       >\n  --------------------------\n         \   ^__^\n          \  (oo)\_______\n             (__)\       )\/\\\n                 ||----w |\n                 ||     ||', 'MOO');
    } else if (command === 'sudo make me a sandwich') {
      terminalPrint('Okay. 🥪  (sudo yetkisi kabul edildi, mutfak servisi simüle edildi.)', 'SANDWICH.EXE');
    } else if (command === 'top' || command === 'htop') {
      terminalPrint('HASAN-OS TASK MANAGER\nCPU  13.7%  [███░░░░░░░]\nRAM  404 MB / 404 MB\nCHAOS  99.9%\nPROCESS  reality.exe  RUNNING', 'PROCESS MONITOR');
    } else if (command === 'matrix' || command === 'sudo systemctl restart matrix') {
      const canvas = $('#matrixCanvas');
      if (canvas) canvas.classList.toggle('matrix-overdrive');
      terminalPrint('Matrix yağmuru yeniden yapılandırıldı. Gerçeklik tutarlılığı: %3.', 'MATRIX OVERDRIVE');
    } else if (command === 'sudo launch-nuke' || command === 'nuke' || command === 'detonate atom') {
      runNuclearEvent();
    } else if (command === 'sudo inject-dopamine' || command === 'inject dopamine' || command === 'dopamine') {
      runDopamineEvent();
    } else if (command === 'shutdown -h now' || command === 'poweroff' || command === 'sudo shutdown now' || command === 'exit') {
      runShutdown();
    } else if (command === 'clear' || command === 'cls') {
      terminalPrint('session initialized.', 'READY');
    } else if (command === 'sudo rm -rf /' || command === 'rm -rf /') {
      terminalPrint('PERMISSION DENIED: Bu web simülasyonu gerçek dosya sistemine erişemez. Neyse ki.', 'ACCESS DENIED');
    } else if (command.startsWith('sudo apt install')) {
      terminalPrint('Paket yöneticisi: gerçek yazılım yüklemesi devre dışı. Sahte paket deposu bulunamadı.', 'APT // 404');
    } else if (terminalOutput) {
      terminalPrint(`bash: ${rawCommand}: komut bulunamadı.`, 'COMMAND NOT FOUND');
    }
    if (terminalInput) terminalInput.value = '';
  });

  closeFilesButton?.addEventListener('click', closeFilesFolder);
  filesHomeButton?.addEventListener('click', () => navigateFiles('root'));
  $('#filesGo')?.addEventListener('click', () => renderFilesFolder(filesHistory[filesHistoryIndex]));
  $('#filesSearch')?.addEventListener('click', () => {
    terminalPrint('Arama sihirbazı: Bu hayatta aradığın şey burada bulunamadı.', 'SEARCH // 0 RESULTS');
  });
  filesList?.addEventListener('click', event => {
    const folderButton = event.target.closest('[data-open-folder]');
    if (folderButton) navigateFiles(folderButton.dataset.openFolder);
  });
  filesBackdrop?.addEventListener('click', event => {
    if (event.target === filesBackdrop) closeFilesFolder();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && filesBackdrop && !filesBackdrop.hidden) closeFilesFolder();
    if (event.key === 'Escape') eventLayer?.querySelectorAll('.nuclear-event, .dopamine-event').forEach(el => el.remove());
  });

  // Matrix rain runs automatically from the first frame.
  const canvas = $('#matrixCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const glyphs = 'アカサタナハマヤラワガザダバパイキシチニヒミリABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-<>';
    const fontSize = 18;
    let drops = [];
    let width = 0;
    let height = 0;
    let dpr = 1;

    function resizeMatrix() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drops = Array.from({ length: Math.ceil(width / fontSize) }, () => Math.random() * (height / fontSize));
      ctx.clearRect(0, 0, width, height);
    }

    function drawMatrix() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.075)';
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        const char = glyphs[Math.floor(Math.random() * glyphs.length)];
        ctx.fillStyle = Math.random() > 0.97 ? '#d7ffb8' : '#39ff14';
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.72 + Math.random() * 0.42;
      }
    }

    resizeMatrix();
    window.addEventListener('resize', resizeMatrix, { passive: true });
    setInterval(drawMatrix, 45);
  }

  // Make autoplay more resilient on browsers that defer media playback.
  const backgroundVideo = $('.background-video');
  if (backgroundVideo) {
    backgroundVideo.muted = true;
    const play = () => backgroundVideo.play().catch(() => {});
    play();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') play();
    });
  }

  // Chaos mode is not a user preference. It is the initial state.
  setTimeout(() => { spawnPopup(); setTimeout(spawnPopup, 900); setTimeout(spawnPopup, 1900); }, 700);
  setInterval(() => {
    if (document.visibilityState === 'visible') spawnPopup();
  }, 5200);
})();
