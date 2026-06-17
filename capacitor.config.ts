import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ch.nicobonani.streaks',
  appName: 'Streaks',
  webDir: 'www',
  backgroundColor: '#0c0e12',
  android: {
    backgroundColor: '#0c0e12'
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_launcher_foreground',
      iconColor: '#3AD353'
    }
  }
};

export default config;
