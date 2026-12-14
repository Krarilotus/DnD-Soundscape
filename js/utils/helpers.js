/**
 * DnD-Soundscape: Utility & Helper Functions
 */

export function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function showToast(message, type = 'info', durationMs = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const iconMap = {
    success: '✨',
    error: '⚠️',
    info: '🎲'
  };

  toast.innerHTML = `<span>${iconMap[type] || '✨'}</span> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, durationMs);
}

export function generateId(prefix = 'stage') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).substr(2, 5)}`;
}

export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

export function equalPowerFade(t) {
  // t is 0.0 to 1.0
  // Returns [gainOut, gainIn]
  return [
    Math.cos(t * 0.5 * Math.PI),
    Math.sin(t * 0.5 * Math.PI)
  ];
}

const MASTER_VOLUME_KEY = 'dnd_soundscape_master_volume';

/**
 * The master volume the listener last set, or null if they never set one.
 * It belongs to the listener and their room, not to an adventure.
 */
export function loadMasterVolumePreference() {
  try {
    const raw = localStorage.getItem(MASTER_VOLUME_KEY);
    if (raw === null) return null;
    const val = parseFloat(raw);
    return Number.isFinite(val) ? clamp(val, 0, 1) : null;
  } catch (e) {
    return null;
  }
}

export function saveMasterVolumePreference(val) {
  try {
    localStorage.setItem(MASTER_VOLUME_KEY, String(clamp(val, 0, 1)));
  } catch (e) {
    // Storage unavailable (private mode): the level still holds for this session.
  }
}
