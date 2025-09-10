// components/BackButton.tsx
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BackButtonProps {
  /** Pages où le bouton ne doit pas apparaître */
  hiddenOnPaths?: string[];
  /** Fonction personnalisée de retour */
  onBack?: () => void;
  /** Texte du bouton (par défaut: "Retour") */
  label?: string;
  /** Variante du bouton */
  variant?: 'default' | 'ghost' | 'outline' | 'secondary';
  /** Taille du bouton */
  size?: 'default' | 'sm' | 'lg' | 'icon';
  /** Classes CSS additionnelles */
  className?: string;
  /** Afficher seulement l'icône (pour mobile) */
  iconOnly?: boolean;
  /** Forcer l'affichage du bouton */
  forceShow?: boolean;
}

export function BackButton({
  hiddenOnPaths = ['/'],
  onBack,
  label = '',
  variant = 'ghost',
  size = 'sm',
  className,
  iconOnly = false,
  forceShow = false
}: BackButtonProps) {
  const navigate = useNavigate();
  const location = useLocation();

  // Logique pour déterminer si le bouton doit être affiché
  const shouldShow = forceShow || !hiddenOnPaths.includes(location.pathname);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      // Vérifier s'il y a un historique de navigation
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        // Sinon, aller à l'accueil
        navigate('/');
      }
    }
  };

  const getIcon = () => {
    // Si pas d'historique, montrer l'icône home
    if (window.history.length <= 1 && !onBack) {
      return <Home className="h-4 w-4" />;
    }
    return <ArrowLeft className="h-4 w-4" />;
  };

  if (!shouldShow) {
    return null;
  }

  return (
    <Button 
      variant={variant}
      size={size}
      onClick={handleBack}
      className={cn(className)}
    >
      {iconOnly ? (
        getIcon()
      ) : (
        <>
          {getIcon()}
          <span className="ml-2">{label}</span>
        </>
      )}
    </Button>
  );
}

// Version avec configuration avancée
interface BackButtonConfig {
  path: string;
  label?: string;
  icon?: React.ComponentType<{ className?: string }>;
  action?: () => void;
}

interface SmartBackButtonProps extends Omit<BackButtonProps, 'onBack' | 'label'> {
  /** Configurations personnalisées par route */
  routeConfigs?: BackButtonConfig[];
}

export function SmartBackButton({
  routeConfigs = [],
  hiddenOnPaths = ['/'],
  variant = 'ghost',
  size = 'sm',
  className,
  iconOnly = false,
  forceShow = false
}: SmartBackButtonProps) {
  const navigate = useNavigate();
  const location = useLocation();

  // Trouver la configuration pour la route actuelle
  const currentConfig = routeConfigs.find(config => 
    config.path === location.pathname
  );

  const shouldShow = forceShow || !hiddenOnPaths.includes(location.pathname);

  const handleBack = () => {
    if (currentConfig?.action) {
      currentConfig.action();
    } else {
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate('/');
      }
    }
  };

  const getIcon = () => {
    if (currentConfig?.icon) {
      const IconComponent = currentConfig.icon;
      return <IconComponent className="h-4 w-4" />;
    }
    
    if (window.history.length <= 1 && !currentConfig?.action) {
      return <Home className="h-4 w-4" />;
    }
    
    return <ArrowLeft className="h-4 w-4" />;
  };

  const getLabel = () => {
    return currentConfig?.label || 'Retour';
  };

  if (!shouldShow) {
    return null;
  }

  return (
    <Button 
      variant={variant}
      size={size}
      onClick={handleBack}
      className={cn(className)}
    >
      {iconOnly ? (
        getIcon()
      ) : (
        <>
          {getIcon()}
          <span className="ml-2">{getLabel()}</span>
        </>
      )}
    </Button>
  );
}

// Hook personnalisé pour gérer l'état du bouton de retour
export function useBackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const canGoBack = window.history.length > 1;
  const isHomePage = location.pathname === '/';

  return {
    goBack,
    canGoBack,
    isHomePage,
    currentPath: location.pathname
  };
}