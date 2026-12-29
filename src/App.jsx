/* Khung ứng dụng: đang ở màn nào, và chuyển màn. */
import { useEffect, useState } from 'react';
import { hush, whenVoiceMissing } from './core/speech.js';
import { toast } from './core/toast.js';
import { config } from './data/index.js';
import { HomeScreen } from './screens/HomeScreen.jsx';
import { MapScreen } from './screens/MapScreen.jsx';
import { PlayScreen } from './screens/PlayScreen.jsx';
import { WinScreen } from './screens/WinScreen.jsx';
import { Toast } from './ui/Toast.jsx';

const screens = { map: MapScreen, play: PlayScreen, win: WinScreen, home: HomeScreen };

export const App = () => {
  const [{ name, args }, setPlace] = useState({ name: 'map' });
  const [skillId, setSkillId] = useState(config.first_skill);

  useEffect(() => {
    let warned = false;
    whenVoiceMissing(() => {
      if (!warned) toast('Máy này chưa có giọng đọc tiếng Việt. Nhờ bố mẹ cài giúp nhé!');
      warned = true;
    });
  }, []);

  const go = (next, nextArgs) => {
    hush();
    setPlace({ name: next, args: nextArgs });
  };
  const Screen = screens[name];
  return (
    <>
      <Screen go={go} skillId={skillId} setSkillId={setSkillId} {...args} />
      <Toast />
    </>
  );
};
