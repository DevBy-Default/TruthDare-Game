const truths = [
    "What's the most awkward romantic moment you've experienced?",
    "Have you ever had a crush on someone unexpected?",
    "What's a secret you've never told anyone about your love life?",
    "Have you ever flirted with someone just for fun?",
    "What's the funniest thing that's happened on a date?",
    "Have you ever been caught staring at someone?",
    "What's your go-to move to impress someone?",
    "Have you ever had a crush on a teacher or boss?",
    "What's the weirdest compliment you've received?",
    "What's the most embarrassing thing you've said to a crush?",
    "Have you ever sent a flirty text by mistake?",
    "What's the most awkward thing you've done while flirting?",
    "Have you ever had a crush on a friend's sibling?",
    "What's the funniest excuse you've used to get out of a date?",
    "What's the most ridiculous thing you've done to impress someone?",
    "Have you ever been caught making out in public?",
    "What's the weirdest thing you've done to keep a secret crush?",
    "What's the most embarrassing thing you've done to get a kiss?",
    "Have you ever had a crush on a stranger?",
    "What's the funniest thing you've done to get a date to say yes?",
    "What's the most awkward thing you've done to get someone's attention?",
    "Have you ever been caught sneaking out to see someone?",
    "What's the weirdest thing you've done to impress someone you liked?",
    "What's the most embarrassing thing you've done to get someone's attention?"
  ];
  
  const dares = [
    "Send a flirty text to the last person you messaged.",
    "Do your best dance for 30 seconds.",
    "Give someone a playful lap dance for 15 seconds.",
    "Send a funny selfie to someone in the room.",
    "Whisper a secret to the person on your right.",
    "Try to kiss your elbow.",
    "Do your best impression of a romantic movie scene.",
    "Let someone write a funny message on your body with a marker.",
    "Do a dramatic reading of a love poem.",
    "Wear your clothes inside out for the next 10 minutes.",
    "Send a flirty emoji to your crush.",
    "Do 10 pushups while making funny faces.",
    "Let someone give you a funny makeover.",
    "Try to balance a spoon on your nose while winking.",
    "Do your best impression of a famous romantic movie character.",
    "Let the group choose a cute nickname for you.",
    "Do a slow-motion runway walk with a playful twist.",
    "Send a funny message to a random contact.",
    "Do your best walk across the room with confidence.",
    "Let someone draw a temporary tattoo on you with a marker.",
    "Try to do a silly dance move.",
    "Send a voice message to someone in the group.",
    "Do your best impression of a romantic song performance.",
    "Let someone style your hair in a funny way.",
    "Try to do a cartwheel while making funny faces.",
    "Send a message to your crush using only emojis.",
    "Do a dramatic reading of a children's book.",
    "Let someone give you a massage with a funny object.",
    "Try to do a backflip (be careful!).",
    "Do a runway walk with a funny and confident attitude.",
    "Send a funny selfie to someone random.",
    "Try to do a headstand while making silly faces.",
    "Do your best impression of a romantic movie kiss scene.",
    "Let someone style your hair with funny accessories.",
    "Try to do the moonwalk with a playful twist.",
    "Do a dramatic reenactment of your first kiss.",
    "Send a message to the person you like the most.",
    "Try to do a somersault while making funny faces.",
    "Do your best impression of a famous singer with a playful twist.",
    "Let someone give you a tattoo with a permanent marker.",
    "Try to do a backbend while making silly faces.",
    "Do a dramatic reading of a children's book with a playful voice.",
    "Send a funny message to your crush.",
    "Try to do a handstand while making funny faces.",
    "Do your best impression of a famous singer with a playful twist.",
    "Let someone give you a facial with whatever they can find.",
    "Try to do a front flip (be careful!).",
    "Do a dramatic reading of your most embarrassing text with a playful twist.",
    "Propose to the person you like in a funny way."
  ];
  
function spinArrow() {
    const arrow = document.getElementById("arrow");
    const resultDisplay = document.getElementById("result-display");
    const sound = document.getElementById("flipSound");
  
    // Play sound
    sound.play();
  
    // Choose random truth or dare
    const type = Math.random() < 0.5 ? 'Truth' : 'Dare';
    const item = type === 'Truth'
      ? truths[Math.floor(Math.random() * truths.length)]
      : dares[Math.floor(Math.random() * dares.length)];
  
    // Clear previous content and spin
    resultDisplay.innerHTML = '';
    arrow.classList.add('spinning');

    // Update result display class based on type
    resultDisplay.classList.remove('truth', 'dare');
    if (type === 'Truth') {
      resultDisplay.classList.add('truth');
    } else {
      resultDisplay.classList.add('dare');
    }
    
    // Show result after spin completes
    setTimeout(() => {
      arrow.classList.remove('spinning');
      resultDisplay.innerHTML = `<strong>${type}:</strong><br>${item}`;
      
      // Point arrow to selected type
      if (type === 'Truth') {
        arrow.style.transform = 'translateX(-50%) rotate(-30deg)';
      } else {
        arrow.style.transform = 'translateX(-50%) rotate(30deg)';
      }
    }, 1500);
  }
