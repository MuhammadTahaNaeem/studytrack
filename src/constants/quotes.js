export const MOTIVATIONAL_QUOTES = [
  "The secret of getting ahead is getting started. - Mark Twain",
  "Education is the most powerful weapon which you can use to change the world. - Nelson Mandela",
  "Success is the sum of small efforts, repeated day in and day out. - Robert Collier",
  "The expert in anything was once a beginner. - Helen Hayes",
  "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
  "The only way to learn mathematics is to do mathematics. - Paul Halmos",
  "Study while others are sleeping; work while others are loafing. - William Arthur Ward",
  "The beautiful thing about learning is that no one can take it away from you. - B.B. King",
  "An investment in knowledge pays the best interest. - Benjamin Franklin",
  "Education is not preparation for life; education is life itself. - John Dewey",
  "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice. - Brian Herbert",
  "Live as if you were to die tomorrow. Learn as if you were to live forever. - Mahatma Gandhi",
  "The more that you read, the more things you will know. The more that you learn, the more places you'll go. - Dr. Seuss",
  "Learning is not attained by chance, it must be sought for with ardor and attended to with diligence. - Abigail Adams",
  "Develop a passion for learning. If you do, you will never cease to grow. - Anthony J. D'Angelo",
  "The roots of education are bitter, but the fruit is sweet. - Aristotle",
  "You don't have to be great to start, but you have to start to be great. - Zig Ziglar",
  "Focus on being productive instead of busy. - Tim Ferriss",
  "Small daily improvements over time lead to stunning results. - Robin Sharma",
  "The harder you work for something, the greater you'll feel when you achieve it. - Unknown"
];

export const getRandomQuote = () => {
  return MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
};
