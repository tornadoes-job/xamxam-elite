import React, { useState } from 'react';
import { Download, X } from 'lucide-react';
import { useInstallPrompt } from '../../hooks/useInstallPrompt';

export default function InstallButton() {
  const { isMobile, isIOS, isInstalled, canInstal, handleInstall } = useInstallPrompt();
  const [dismissed, setDismissed] = useState(false);

  // N'affiche le bouton que sur mobile et si la PWA n'est pas installée
  if (!isMobile || isInstalled || dismissed) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm animate-slideInUp">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-lg p-4 flex items-start gap-3 border border-blue-500">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm mb-1 flex items-center gap-2">
            <Download size={16} />
            {isIOS ? 'Ajouter à l\'écran d\'accueil' : 'Installer l\'application'}
          </h3>
          <p className="text-xs text-blue-100 mb-3">
            {isIOS
              ? 'Appuyez sur Partager et sélectionnez "Sur l\'écran d\'accueil"'
              : 'Accédez rapidement à FormTrack depuis votre téléphone'}
          </p>
          {!isIOS && canInstal && (
            <button
              onClick={handleInstall}
              className="w-full bg-white text-blue-600 font-semibold py-2 px-3 rounded transition-all hover:bg-blue-50 text-sm"
            >
              Télécharger maintenant
            </button>
          )}
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-blue-200 hover:text-white transition-colors flex-shrink-0"
          aria-label="Fermer"
        >
          <X size={18} />
        </button>
      </div>

      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(100px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideInUp {
          animation: slideInUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
