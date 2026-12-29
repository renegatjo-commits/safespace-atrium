;(() => {
  'use strict';
  const rate = 24000, sounds = new Map(), playing = new Set();
  let context, enabled = true;

  // Render each prop once on first use. Time values are in milliseconds.
  function render(action) {
    const data = new Float32Array(rate * 1.5);
    let length = 0;
    function layer(noisy, delay, duration, attack, from, to, gain, q = 1) {
      const start = Math.round(delay * rate / 1000), count = Math.round(duration * rate / 1000);
      length = Math.max(length, start + count);
      let phase = 0, x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let i = 0; i < count; ++i) {
        const u = i / count, w = 2 * Math.PI / rate * (from + (to - from) * u);
        const v = u * duration / attack;
        const env = v < 1 ? v * (2 - v) : ((1 - u) / (1 - attack / duration)) ** 3;
        let sample;
        if (noisy) {
          // A moving band of noise models paper, air, and rough surfaces.
          const x = Math.random() * 2 - 1, a = Math.sin(w) / (2 * q);
          const y = (a * (x - x2) + 2 * Math.cos(w) * y1 - (1 - a) * y2) / (1 + a);
          x2 = x1; x1 = x; y2 = y1; y1 = y;
          sample = y;
        } else {
          phase += w;
          sample = Math.sin(phase);
        }
        data[start + i] += sample * env * gain;
      }
    }
    const brush = (...args) => layer(true, ...args);
    const ring = (...args) => layer(false, ...args);
    function knock(t, pitch, volume) {
      brush(t, 56, 1, 2600, 680, volume);
      ring(t, 112, 2, pitch, pitch * .48, .55 * volume);
      ring(t + 2, 55, 1, pitch * 2.67, pitch * 2.56, .19 * volume);
    }
    function metal(t, f, volume, decay) {
      brush(t, 17, .45, 5350, 1580, volume);
      ring(t, decay, .8, f, f * .996, volume * .37);
      ring(t + 1, decay * .58, .6, f * 2.39, f * 2.4, volume * .19);
      ring(t, decay * .33, .4, f * 3.78, f * 3.76, volume * .1);
    }
    switch (action) {
      case 'paper':
        brush(0, 245, 76, 550, 2870, .8);
        brush(68, 210, 65, 3640, 890, .58);
        for (const t of [38, 65, 86, 128, 166]) brush(t, 36, 4, 4200, 1820, .27);
        knock(204, 175, .31);
        break;
      case 'ask':
        for (const [t, d] of [[0, 70], [63, 49], [132, 98], [211, 52], [268, 125]]) {
          brush(t, d, d * .26, 1600 + d * 17, 5100 - d * 28, .58, 2.6);
          brush(t, d * .8, 6, 5200, 3100, .14);
        }
        break;
      case 'wand':
        brush(0, 435, 143, 240, 4600, .68, 2);
        brush(89, 355, 81, 2230, 360, .48, 1.4);
        ring(39, 233, 133, 255, 974, .095);
        ring(173, 370, 5, 3280, 3390, .057);
        break;
      case 'danger':
        brush(0, 620, 51, 840, 70, 1.2);
        ring(0, 790, 26, 142, 67, .54);
        ring(3, 622, 49, 154, 90, .38);
        ring(12, 513, 25, 322, 128, .15);
        break;
      case 'antidote':
        brush(0, 51, 2, 4100, 1350, .54);
        ring(0, 435, 2, 1613, 1609, .26);
        ring(0, 204, 1, 3692, 3688, .092);
        brush(74, 490, 114, 576, 1400, .55, 2.4);
        for (const [t, f] of [[87, 407], [153, 691], [244, 328], [305, 880], [429, 557]]) {
          ring(t, 74, 7, f, f * 2.6, .18);
        }
        break;
      case 'reveal':
      case 'end': {
        const rising = action === 'end';
        brush(0, 911, 176, rising ? 470 : 5200, rising ? 6200 : 280, .27, 2.2);
        for (let i = 0; i < 17; i++) {
          const t = i * 31 + Math.random() * 32;
          const f = 916 + (rising ? i : 16 - i) * 167 + Math.random() * 870;
          ring(t, 296 + Math.random() * 336, 6, f, f * (rising ? 1.028 : .88), .061);
          ring(t + 22, 370, 9, f * 1.019, f, .026);
        }
        break;
      }
      case 'approve':
        brush(0, 82, 36, 1800, 550, .45);
        knock(45, 193, 1);
        ring(48, 166, 2, 104, 72, .33);
        knock(101, 380, .19);
        brush(175, 118, 8, 3020, 1210, .28);
        break;
      case 'wrong':
        knock(0, 116, 1);
        ring(0, 525, 4, 99, 39, .87);
        brush(5, 404, 15, 1010, 170, .92);
        knock(94, 148, .36);
        ring(54, 411, 7, 235, 138, .19);
        break;
      case 'next':
        for (const [t, level] of [[0, .52], [260, .76], [533, 1]]) {
          knock(t, 154 + 52 * level, level);
          brush(t + 42, 138, 14, 1110, 430, level);
          knock(t + 82, 242, .27 * level);
          brush(t + 97, 247, 41, 630, 1370, .29 * level);
        }
        break;
      case 'step':
        brush(0, 88, 17, 1460, 470, .52);
        knock(17, 158, .97);
        ring(22, 234, 5, 96, 59, .48);
        brush(58, 153, 5, 725, 243, 1.15);
        knock(76, 222, .31);
        break;
      case 'cuff':
        for (const t of [0, 38, 67, 87]) metal(t, 1563, .46, 39);
        knock(105, 398, .68);
        metal(106, 1019, 1, 211);
        metal(116, 1825, .47, 126);
        break;
      case 'chain':
        for (const [t, v] of [[0, .49], [21, .71], [31, .48], [78, 1], [91, .54], [136, .72], [189, .31]]) {
          metal(t, 1260 + Math.random() * 1070, v, 135);
        }
        break;
      case 'hiss':
        brush(0, 1230, 240, 4500, 7600, .82, 2.4);
        brush(54, 958, 183, 8400, 5500, .44, 1.6);
        brush(276, 936, 122, 2450, 1640, .4, 3.4);
        break;
      case 'tick':
        brush(0, 11, .45, 3300, 1380, .44);
        ring(0, 28, .5, 1207, 1110, .29);
        break;
      case 'mail':
        brush(0, 172, 65, 1550, 545, .64);
        for (const [t, v] of [[58, 1], [81, .69], [128, .82], [187, .52]]) {
          brush(t, 72, 2, 3160, 770, v);
          brush(t + 9, 142, 17, 870, 3770, v * .75);
          ring(t, 73, 2, 189, 124, v * .17);
        }
        break;
      default: return;
    }
    let peak = 0;
    for (let i = 0; i < length; ++i) peak = Math.max(peak, Math.abs(data[i]));
    const buffer = context.createBuffer(1, length, rate), channel = buffer.getChannelData(0);
    const ceiling = {
      hiss: .1, ask: .105, paper: .15, reveal: .115, end: .125, danger: .15,
      step: .155, cuff: .13, chain: .085, tick: .027, mail: .1
    }[action] || .2;
    for (let i = 0; i < length; ++i) channel[i] = data[i] * ceiling / peak;
    sounds.set(action, buffer);
    return buffer;
  }

  function fade(voice) {
    const now = context.currentTime;
    voice.gain.gain.setTargetAtTime(0, now, .002);
    voice.source.stop(now + .012);
    playing.delete(voice);
  }

  window.foley = action => {
    try {
      if (action === 'off') {
        enabled = false;
        playing.forEach(fade);
        return;
      }
      if (action === 'on') enabled = true;
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!enabled || !Audio) return;
      if (!context || context.state === 'closed') {
        context = new Audio();
        playing.clear();
      }
      if (context.state !== 'running') context.resume().catch(() => {});
      if (action === 'on') return;
      const buffer = sounds.get(action) || render(action);
      if (!buffer) return;
      if (playing.size >= 3) fade(playing.values().next().value);
      const source = context.createBufferSource(), gain = context.createGain();
      const voice = { source, gain };
      source.buffer = buffer;
      source.playbackRate.value = .962 + Math.random() * .076;
      source.connect(gain);
      gain.connect(context.destination);
      source.onended = () => {
        playing.delete(voice);
        source.disconnect();
        gain.disconnect();
      };
      source.start();
      playing.add(voice);
    } catch (_) { /* Audio may be disabled by the embedding browser. */ }
  };
})();
