export const SUBJECT_COLORS = [
  { value: 'blue', label: 'Blue', class: 'bg-blue-500', hex: '#3b82f6' },
  { value: 'red', label: 'Red', class: 'bg-red-500', hex: '#ef4444' },
  { value: 'green', label: 'Green', class: 'bg-green-500', hex: '#22c55e' },
  { value: 'yellow', label: 'Yellow', class: 'bg-yellow-500', hex: '#eab308' },
  { value: 'purple', label: 'Purple', class: 'bg-purple-500', hex: '#a855f7' },
  { value: 'pink', label: 'Pink', class: 'bg-pink-500', hex: '#ec4899' },
];

export const getColorByValue = (value) => {
  return SUBJECT_COLORS.find(color => color.value === value) || SUBJECT_COLORS[0];
};
