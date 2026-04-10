import { Category, MessageItem } from './types';

export const QUICK_NEEDS: MessageItem[] = [
  {
    id: 'food',
    icon: '🍽️',
    label: { en: 'Food', ta: 'உணவு' },
    message: { en: 'I am hungry. I need food.', ta: 'எனக்கு பசிக்கிறது. எனக்கு உணவு வேண்டும்.' },
    color: 'bg-green-500',
  },
  {
    id: 'water',
    icon: '💧',
    label: { en: 'Water', ta: 'தண்ணீர்' },
    message: { en: 'I am thirsty. I need water.', ta: 'எனக்கு தாகமாக இருக்கிறது. எனக்கு தண்ணீர் வேண்டும்.' },
    color: 'bg-blue-500',
  },
  {
    id: 'emergency',
    icon: '🚑',
    label: { en: 'Emergency', ta: 'அவசரம்' },
    message: { en: 'This is an emergency. Please help me.', ta: 'இது ஒரு அவசர நிலை. தயவுசெய்து எனக்கு உதவுங்கள்.' },
    color: 'bg-red-600',
  },
  {
    id: 'pain',
    icon: '🤕',
    label: { en: 'Pain', ta: 'வலி' },
    message: { en: 'I am in pain. I need medical help.', ta: 'எனக்கு வலியாக இருக்கிறது. எனக்கு மருத்துவ உதவி வேண்டும்.' },
    color: 'bg-orange-500',
  },
];

export const CATEGORIES: Category[] = [
  {
    id: 'food_cat',
    icon: '🍚',
    label: { en: 'Food & Drink', ta: 'உணவு மற்றும் பானம்' },
    color: 'bg-emerald-100 dark:bg-emerald-900/30',
    items: [
      { id: 'rice', icon: '🍚', label: { en: 'Rice', ta: 'சாதம்' }, message: { en: 'I want rice.', ta: 'எனக்கு சாதம் வேண்டும்.' } },
      { id: 'bread', icon: '🍞', label: { en: 'Bread', ta: 'ரொட்டி' }, message: { en: 'I want bread.', ta: 'எனக்கு ரொட்டி வேண்டும்.' } },
      { id: 'fruit', icon: '🍎', label: { en: 'Fruit', ta: 'பழம்' }, message: { en: 'I want fruit.', ta: 'எனக்கு பழம் வேண்டும்.' } },
      { id: 'milk', icon: '🥛', label: { en: 'Milk', ta: 'பால்' }, message: { en: 'I want milk.', ta: 'எனக்கு பால் வேண்டும்.' } },
      { id: 'tea', icon: '☕', label: { en: 'Tea', ta: 'தேநீர்' }, message: { en: 'I want tea.', ta: 'எனக்கு தேநீர் வேண்டும்.' } },
    ],
  },
  {
    id: 'health_cat',
    icon: '💊',
    label: { en: 'Health', ta: 'ஆரோக்கியம்' },
    color: 'bg-rose-100 dark:bg-rose-900/30',
    items: [
      { id: 'medicine', icon: '💊', label: { en: 'Medicine', ta: 'மருந்து' }, message: { en: 'I need my medicine.', ta: 'எனக்கு மருந்து வேண்டும்.' } },
      { id: 'doctor', icon: '👨‍⚕️', label: { en: 'Doctor', ta: 'மருத்துவர்' }, message: { en: 'I want to see a doctor.', ta: 'நான் மருத்துவரை பார்க்க வேண்டும்.' } },
      { id: 'sleep', icon: '😴', label: { en: 'Sleep', ta: 'தூக்கம்' }, message: { en: 'I want to sleep.', ta: 'நான் தூங்க வேண்டும்.' } },
      { id: 'washroom', icon: '🚻', label: { en: 'Washroom', ta: 'கழிப்பறை' }, message: { en: 'I need to use the washroom.', ta: 'நான் கழிப்பறைக்கு செல்ல வேண்டும்.' } },
    ],
  },
  {
    id: 'help_cat',
    icon: '🙏',
    label: { en: 'Help', ta: 'உதவி' },
    color: 'bg-amber-100 dark:bg-amber-900/30',
    items: [
      { id: 'help_me', icon: '🆘', label: { en: 'Help Me', ta: 'உதவுங்கள்' }, message: { en: 'Please help me with this.', ta: 'தயவுசெய்து இதில் எனக்கு உதவுங்கள்.' } },
      { id: 'lost', icon: '📍', label: { en: 'I am lost', ta: 'வழி தெரியவில்லை' }, message: { en: 'I am lost. Can you guide me?', ta: 'நான் வழி தெரியாமல் இருக்கிறேன். எனக்கு வழிகாட்ட முடியுமா?' } },
      { id: 'phone', icon: '📱', label: { en: 'Phone', ta: 'தொலைபேசி' }, message: { en: 'I need to make a phone call.', ta: 'நான் ஒரு போன் கால் செய்ய வேண்டும்.' } },
    ],
  },
  {
    id: 'travel_cat',
    icon: '🚌',
    label: { en: 'Travel', ta: 'பயணம்' },
    color: 'bg-sky-100 dark:bg-sky-900/30',
    items: [
      { id: 'bus', icon: '🚌', label: { en: 'Bus', ta: 'பேருந்து' }, message: { en: 'I want to go by bus.', ta: 'நான் பேருந்தில் செல்ல வேண்டும்.' } },
      { id: 'home', icon: '🏠', label: { en: 'Home', ta: 'வீடு' }, message: { en: 'I want to go home.', ta: 'நான் வீட்டிற்கு செல்ல வேண்டும்.' } },
      { id: 'stop', icon: '🛑', label: { en: 'Stop', ta: 'நில்' }, message: { en: 'Please stop here.', ta: 'தயவுசெய்து இங்கே நிறுத்துங்கள்.' } },
    ],
  },
  {
    id: 'personal_cat',
    icon: '👕',
    label: { en: 'Personal', ta: 'தனிப்பட்ட' },
    color: 'bg-purple-100 dark:bg-purple-900/30',
    items: [
      { id: 'clothes', icon: '👕', label: { en: 'Clothes', ta: 'துணிகள்' }, message: { en: 'I need to change my clothes.', ta: 'நான் என் துணிகளை மாற்ற வேண்டும்.' } },
      { id: 'money', icon: '💰', label: { en: 'Money', ta: 'பணம்' }, message: { en: 'I need some money.', ta: 'எனக்கு கொஞ்சம் பணம் வேண்டும்.' } },
      { id: 'family', icon: '👨‍👩-👧‍👦', label: { en: 'Family', ta: 'குடும்பம்' }, message: { en: 'I want to talk to my family.', ta: 'நான் என் குடும்பத்தினருடன் பேச வேண்டும்.' } },
      { id: 'home_p', icon: '🏠', label: { en: 'Home', ta: 'வீடு' }, message: { en: 'I want to go home.', ta: 'நான் வீட்டிற்கு செல்ல வேண்டும்.' } },
    ],
  },
  {
    id: 'routine_cat',
    icon: '⏰',
    label: { en: 'Routine', ta: 'தினசரி பழக்கம்' },
    color: 'bg-blue-100 dark:bg-blue-900/30',
    items: [
      { id: 'brush', icon: '🪥', label: { en: 'Brush', ta: 'பல் துலக்குதல்' }, message: { en: 'I need to brush my teeth.', ta: 'நான் பல் துலக்க வேண்டும்.' } },
      { id: 'bath', icon: '🚿', label: { en: 'Bath', ta: 'குளியல்' }, message: { en: 'I want to take a bath.', ta: 'நான் குளிக்க வேண்டும்.' } },
      { id: 'dress', icon: '👗', label: { en: 'Dress Up', ta: 'உடை அணிதல்' }, message: { en: 'I need help dressing up.', ta: 'எனக்கு உடை அணிய உதவி வேண்டும்.' } },
      { id: 'walk', icon: '🚶', label: { en: 'Walk', ta: 'நடைப்பயிற்சி' }, message: { en: 'I want to go for a walk.', ta: 'நான் நடைப்பயிற்சி செல்ல வேண்டும்.' } },
    ],
  },
];
