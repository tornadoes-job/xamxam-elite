import { useState, useEffect } from 'react';

export function useInstallPrompt() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Détecte si on est sur mobile
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor || window.opera;
      const mobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
        userAgent.toLowerCase()
      );
      const ios = /iphone|ipad|ipod/.test(userAgent.toLowerCase());
      
      setIsMobile(mobile);
      setIsIOS(ios);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Détecte si l'app est déjà installée
    const checkInstalled = () => {
      if (window.navigator.standalone === true) {
        setIsInstalled(true);
      }
      if (window.matchMedia('(display-mode: standalone)').matches) {
        setIsInstalled(true);
      }
    };

    checkInstalled();
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleBeforeInstallPrompt = (e) => {
    // Empêche le mini-infobar de s'afficher automatiquement
    e.preventDefault();
    // Stocke l'événement pour utilisation ultérieure
    setInstallPrompt(e);
    setIsInstalled(false);
  };

  const handleAppInstalled = () => {
    console.log('PWA installée');
    setInstallPrompt(null);
    setIsInstalled(true);
  };

  const handleInstall = async () => {
    if (!installPrompt) {
      return;
    }

    // Affiche le prompt d'installation
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('Utilisateur a accepté l\'installation');
    } else {
      console.log('Utilisateur a rejeté l\'installation');
    }
    
    setInstallPrompt(null);
  };

  return {
    installPrompt,
    isMobile,
    isIOS,
    isInstalled,
    canInstal: installPrompt !== null,
    handleInstall
  };
}
