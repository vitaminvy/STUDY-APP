import '@fontsource/baloo-2/vietnamese-600.css';
import '@fontsource/baloo-2/vietnamese-700.css';
import '@fontsource/baloo-2/vietnamese-800.css';
import '@fontsource/baloo-2/latin-600.css';
import '@fontsource/baloo-2/latin-700.css';
import '@fontsource/baloo-2/latin-800.css';
import './styles.css';
import { toast } from './core/fx.js';
import { go, listen } from './core/nav.js';
import { whenVoiceMissing } from './core/speech.js';
import { listenTaps } from './screens/play.js';
import './screens/map.js';
import './screens/win.js';
import './screens/home.js';

let warned = false;
whenVoiceMissing(() => {
  if (!warned) toast('Máy này chưa có giọng đọc tiếng Việt. Nhờ bố mẹ cài giúp nhé!');
  warned = true;
});

listenTaps();
listen();
go('map');
