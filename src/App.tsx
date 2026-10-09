/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ScreenId, Destination } from './types/travel';
import { DeviceFrame } from './components/common/DeviceFrame';
import { PresentationBar } from './components/common/PresentationBar';
import { BottomNav } from './components/common/BottomNav';
import { SplashScreen } from './components/screens/SplashScreen';
import { OnboardingScreen } from './components/screens/OnboardingScreen';
import { DiscoverScreen } from './components/screens/DiscoverScreen';
import { PlannerWizardScreen } from './components/screens/PlannerWizardScreen';
import { ItineraryScreen } from './components/screens/ItineraryScreen';
import { PriceCompareScreen } from './components/screens/PriceCompareScreen';
import { WalletScreen } from './components/screens/WalletScreen';
import { VerifiedInfoScreen } from './components/screens/VerifiedInfoScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = React.useState<ScreenId>('splash');
  const [frameType, setFrameType] = React.useState<'iphone' | 'android' | 'fullscreen'>('iphone');
  const [selectedDestination, setSelectedDestination] = React.useState<Destination | null>(null);
  const [plannerDestinationId, setPlannerDestinationId] = React.useState<string>('jaipur');

  // Bottom navigation visibility: hide on splash & onboarding
  const showBottomNav = currentScreen !== 'splash' && currentScreen !== 'onboarding';

  const handleLaunchPlanner = (destId?: string) => {
    if (destId) setPlannerDestinationId(destId);
    setCurrentScreen('planner');
  };

  const handleSelectDestination = (dest: Destination) => {
    setSelectedDestination(dest);
    setPlannerDestinationId(dest.id);
    setCurrentScreen('planner');
  };

  const handlePlannerComplete = (_tripDetails: {
    destinationName: string;
    daysCount: number;
    party: string;
    budget: string;
    style: string;
  }) => {
    setCurrentScreen('itinerary');
  };

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onContinue={() => setCurrentScreen('onboarding')} />;
      case 'onboarding':
        return <OnboardingScreen onComplete={() => setCurrentScreen('discover')} />;
      case 'discover':
        return (
          <DiscoverScreen
            onSelectDestination={handleSelectDestination}
            onLaunchPlanner={handleLaunchPlanner}
            onNavigate={(screen) => setCurrentScreen(screen)}
          />
        );
      case 'planner':
        return (
          <PlannerWizardScreen
            initialDestinationId={plannerDestinationId}
            onGenerateComplete={handlePlannerComplete}
            onCancel={() => setCurrentScreen('discover')}
          />
        );
      case 'itinerary':
        return (
          <ItineraryScreen
            onBackToExplore={() => setCurrentScreen('discover')}
            onOpenPriceRadar={() => setCurrentScreen('price_compare')}
          />
        );
      case 'price_compare':
        return <PriceCompareScreen />;
      case 'wallet':
        return <WalletScreen />;
      case 'verified_info':
        return <VerifiedInfoScreen />;
      case 'profile':
        return (
          <ProfileScreen
            onResetDemo={() => setCurrentScreen('splash')}
            onNavigate={(screen) => setCurrentScreen(screen)}
          />
        );
      default:
        return (
          <DiscoverScreen
            onSelectDestination={handleSelectDestination}
            onLaunchPlanner={handleLaunchPlanner}
            onNavigate={(screen) => setCurrentScreen(screen)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 flex flex-col justify-between selection:bg-teal-500 selection:text-slate-950">
      {/* University Capstone Presentation Toolbar (Fixed Top) */}
      <PresentationBar
        currentScreen={currentScreen}
        onSelectScreen={(screen) => setCurrentScreen(screen)}
        frameType={frameType}
        onChangeFrame={(frame) => setFrameType(frame)}
      />

      {/* Main Interactive Stage with Device Mockup */}
      <main className="flex-1 w-full flex items-center justify-center p-2 sm:p-4 overflow-x-hidden">
        <DeviceFrame frameType={frameType}>
          {/* Active Screen View */}
          <div className="flex-1 w-full h-full overflow-hidden flex flex-col relative">
            {renderActiveScreen()}
          </div>

          {/* Smooth Rounded Bottom Navigation */}
          {showBottomNav && (
            <BottomNav
              currentScreen={currentScreen}
              onNavigate={(screen) => setCurrentScreen(screen)}
            />
          )}
        </DeviceFrame>
      </main>
    </div>
  );
}
