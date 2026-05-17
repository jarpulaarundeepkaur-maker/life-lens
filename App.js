import { useState } from "react";

function App() {
  const questions = [
  {
    question: "A close friend starts hanging out with a new group known for bunking classes and spreading rumors. Your friend seems to be changing negatively. What do you usually do?",
    options: [
      { text: "Directly confront them and share your concerns.", trait: "assertive" },
      { text: "Casually drop hints hoping they realize.", trait: "passive" },
      { text: "Stay silent and observe without interfering.", trait: "avoidant" },
      { text: "Distance yourself from them gradually and stay in touch.", trait: "protective" }
    ]
  },
  {
    question: "You discover a good friend has been talking negatively about you behind your back but acts normal to your face. How do you respond?",
    options: [
      { text: "Confront them immediately and ask for explanation.", trait: "assertive" },
      { text: "Talk to them calmly later about how it hurt you.", trait: "secure" },
      { text: "Ignore it and continue the friendship.", trait: "peoplepleaser" },
      { text: "Start talking negatively about them too (revenge).", trait: "reactive" }
    ]
  },
  {
    question: "A friend has cancelled plans with you at the last minute for the third time. How do you handle it?",
    options: [
      { text: "Express disappointment and set a clear boundary.", trait: "assertive" },
      { text: "Jokingly call them out but let it go.", trait: "secure" },
      { text: "Stop making plans with them.", trait: "avoidant" },
      { text: "Pretend it’s fine to avoid conflict.", trait: "peoplepleaser" }
    ]
  },
  {
    question: "One of your friends is clearly struggling (low attendance, stressed, skipping meals) but keeps saying 'I’m fine.' What’s your approach?",
    options: [
      { text: "Keep checking on them regularly and offer help.", trait: "supportive" },
      { text: "Inform a warden/teacher if it looks serious.", trait: "responsible" },
      { text: "Share your own struggles to make them comfortable.", trait: "empathetic" },
      { text: "Reduce interaction as it drains you.", trait: "avoidant" }
    ]
  },
  {
    question: "In a group project, a teammate publicly blames you for a mistake that wasn’t fully your fault. Your usual reaction is:",
    options: [
      { text: "Defend yourself calmly with facts in front of everyone.", trait: "assertive" },
      { text: "Stay quiet during the meeting but feel angry inside.", trait: "overthink" },
      { text: "Apologize to keep peace even if not fully at fault.", trait: "peoplepleaser" },
      { text: "Blame them back or get defensive.", trait: "reactive" }
    ]
  },
  {
    question: "During an argument with a friend, they say something that deeply hurts you. How do you usually respond?",
    options: [
      { text: "Tell them immediately that it hurt you.", trait: "assertive" },
      { text: "Go silent and need time to process.", trait: "avoidant" },
      { text: "Hurt them back with words.", trait: "reactive" },
      { text: "Pretend it’s okay and move on quickly.", trait: "peoplepleaser" }
    ]
  },
  {
    question: "You see your friends ganging up on someone in a group chat and it starts feeling unfair, even though you partly agree. What do you do?",
    options: [
      { text: "Speak up in support of the person being targeted.", trait: "courageous" },
      { text: "Stay silent but feel uncomfortable.", trait: "passive" },
      { text: "Privately message the person later.", trait: "empathetic" },
      { text: "Join the group to stay on their good side.", trait: "approvalseeking" }
    ]
  },
  {
    question: "Someone in your friend circle repeatedly makes 'jokes' that make you uncomfortable. How do you usually handle it?",
    options: [
      { text: "Tell them directly that those jokes are not okay.", trait: "assertive" },
      { text: "Laugh along but feel bad inside.", trait: "peoplepleaser" },
      { text: "Start avoiding that person.", trait: "avoidant" },
      { text: "Make similar jokes back.", trait: "reactive" }
    ]
  },
  {
    question: "You send a friend a message sharing something important/personal and they leave you on read for many hours/days. What’s your usual reaction?",
    options: [
      { text: "Follow up asking if they saw it.", trait: "anxious" },
      { text: "Feel ignored and get upset but don’t say anything.", trait: "overthink" },
      { text: "Understand they’re busy and wait patiently.", trait: "secure" },
      { text: "Double-text or call them.", trait: "anxious" }
    ]
  },
  {
    question: "A friend texts you late at night with their problem while you’re studying or sleeping. What do you usually do?",
    options: [
      { text: "Reply immediately and try to help.", trait: "supportive" },
      { text: "Reply next morning politely.", trait: "balanced" },
      { text: "Read but reply much later.", trait: "avoidant" },
      { text: "Tell them you’re busy right now.", trait: "boundarysetter" }
    ]
  },
  {
    question: "You achieve something big (good grades, internship, event success) and notice some friends becoming overly praising or distant/competitive. How do you handle it?",
    options: [
      { text: "Enjoy it but stay humble with everyone.", trait: "secure" },
      { text: "Feel uncomfortable and downplay your success.", trait: "peoplepleaser" },
      { text: "Spend more time with supportive friends.", trait: "healthy" },
      { text: "Feel proud but worry about losing friends.", trait: "anxious" }
    ]
  },
  {
    question: "Your friends are planning to skip an important class or submit an assignment late and they pressure you to join. What do you usually do?",
    options: [
      { text: "Politely refuse and do your own thing.", trait: "independent" },
      { text: "Join them to not feel left out.", trait: "approvalseeking" },
      { text: "Try to convince them not to skip.", trait: "responsible" },
      { text: "Make an excuse and avoid the situation.", trait: "avoidant" }
    ]
  },
  {
    question: "You are overloaded with assignments but a friend keeps asking for favors (notes, explanations, emotional support). What’s your pattern?",
    options: [
      { text: "Help them even if it affects your work.", trait: "peoplepleaser" },
      { text: "Help only if you have time.", trait: "balanced" },
      { text: "Say no politely and set boundaries.", trait: "boundarysetter" },
      { text: "Avoid their messages for a while.", trait: "avoidant" }
    ]
  },
  {
    question: "A long-time friend starts drifting away due to new schedule/priorities. How do you usually react?",
    options: [
      { text: "Reach out and try to maintain the friendship.", trait: "secure" },
      { text: "Accept it and focus on new people.", trait: "independent" },
      { text: "Feel hurt but don’t say anything.", trait: "anxious" },
      { text: "Get angry and call them out.", trait: "reactive" }
    ]
  },
  {
    question: "Someone in your circle betrays your trust (shares your personal info or takes credit for your work). What’s your usual response?",
    options: [
      { text: "Confront them and cut off contact if needed.", trait: "assertive" },
      { text: "Forgive them if they apologize.", trait: "secure" },
      { text: "Distance yourself without explanation.", trait: "avoidant" },
      { text: "Give them another chance easily.", trait: "peoplepleaser" }
    ]
  }
];

  const [showTips, setShowTips] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState([]);
  const anxious = answers.filter(a => a === "anxious").length;
  const avoidant = answers.filter(a => a === "avoidant").length;
  const secure = answers.filter(a => a === "secure").length;
  const overthink = answers.filter(a => a === "overthink").length;
  const [hovered, setHovered] = useState(null);

  function handleAnswer(trait) {
    setAnswers(prev => {
      const updated = [...prev, trait];

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setFinished(true);
      }

      return updated;
    });
  }

  const progress = Math.round(((answers.length + 1) / questions.length) * 100);

  // ---------------- RESULT ENGINE ----------------
  let result = "";
  let attract = "";
  let future = "";
  let tipsText = "";

  const assertive = answers.filter(a => a === "assertive").length;
  const peoplepleaser = answers.filter(a => a === "peoplepleaser").length;
  const reactive = answers.filter(a => a === "reactive").length;

  if (finished) {
    if (assertive >= 4) {
      result = "You value honesty, boundaries, and direct communication in relationships.";
      attract = "You often attract people who rely on your emotional strength and clarity.";
      future = "Your ability to communicate clearly can help build stable and respectful friendships.";
      tipsText = "While your directness is a major superpower, remember to balance your strong boundaries with gentle empathy to keep interactions inviting. Try holding space for others to process their thoughts completely before step-by-step sorting through the solution.";
    } 
    else if (peoplepleaser >= 4) {
      result = "You often prioritize keeping peace over expressing your true feelings.";
      attract = "You tend to attract emotionally demanding people because of your kindness.";
      future = "Without stronger boundaries, you may slowly feel emotionally drained or overlooked.";
      tipsText = "Practice reminding yourself that saying 'no' to keep your schedule balanced does not make you a bad or unsupportive friend. Your needs are just as crucial as everyone else's, so start expressing your honest comfort levels early on.";
    } 
    else if (avoidant >= 4) {
      result = "You tend to emotionally withdraw when situations become stressful or overwhelming.";
      attract = "You often attract emotionally intense people who seek reassurance from you.";
      future = "Over time, emotional distancing may create loneliness even when people care about you.";
      tipsText = "Stepping back to clear your head can be protective, but try letting people know you just need temporary processing space instead of going completely quiet. Opening the door slightly to share your inner worldview will foster much deeper, securely bound connections.";
    } 
    else if (reactive >= 3) {
      result = "You react strongly when emotionally hurt and prefer protecting yourself immediately.";
      attract = "You often attract conflict-heavy or emotionally unpredictable relationships.";
      future = "Learning emotional control can improve trust and reduce unnecessary conflicts.";
      tipsText = "When a text or conflict catches you off guard, try counting to ten and taking a deep breath before responding instantly out of self-defense. Pausing grants your mind the clarity to address the root problem rather than accidentally escalating the heat of the moment.";
    } 
    else if (overthink >= 3 || anxious >= 3) {
      result = "You deeply analyze emotional situations and may fear losing important connections.";
      attract = "You often attract emotionally confusing people because you invest heavily in relationships.";
      future = "If unmanaged, overthinking may lead to emotional exhaustion and self-doubt.";
      tipsText = "Whenever your mind starts endlessly replaying mixed signals, gently remind yourself that someone else's delayed response is rarely a true reflection of your personal worth. Try channeling that intense analytical focus back into your own hobbies and personal peace of mind.";
    } 
    else if (secure >= 3) {
      result = "You have a balanced and emotionally mature approach to friendships and conflict.";
      attract = "You usually attract emotionally stable and respectful people.";
      future = "Your healthy mindset can help create long-lasting and supportive relationships.";
      tipsText = "Your grounded mindset is highly effective at establishing natural, respectful equilibrium throughout your social circle. Keep modeling these strong listening patterns and collaborative check-ins, as they actively inspire growth in your close friends too.";
    } 
    else {
      result = "You show a mix of emotional patterns depending on the situation and people involved.";
      attract = "You adapt differently depending on who you connect with emotionally.";
      future = "Greater self-awareness will help you build healthier emotional habits over time.";
      tipsText = "Since your social dynamics subtly shift depending on the specific group layout, notice which environments bring out your most comfortable self. Intentionally leaning toward connections that naturally respect your baseline will provide consistent clarity moving forward.";
    }
  }

  // --- THE ESSENTIAL STAR AND KITTY VECTOR COMPONENT ---
  const AestheticOverlay = () => (
    <>
      {/* Background Floating Sparkle Stars */}
      <span style={{ ...styles.star, top: "-30px", left: "-60px", fontSize: "32px", color: "#FFFFFF" }}>✦</span>
      <span style={{ ...styles.star, top: "140px", left: "-110px", fontSize: "20px", color: "#E2E6FF", opacity: 0.7 }}>✦</span>
      <span style={{ ...styles.star, top: "290px", left: "-70px", fontSize: "26px", color: "#FFFFFF" }}>✦</span>
      <span style={{ ...styles.star, top: "400px", left: "-40px", fontSize: "16px", color: "#FFFFFF", opacity: 0.4 }}>✧</span>

      <span style={{ ...styles.star, top: "-40px", right: "-50px", fontSize: "28px", color: "#FFFFFF" }}>✦</span>
      <span style={{ ...styles.star, top: "90px", right: "-120px", fontSize: "36px", color: "#E2E6FF" }}>✦</span>
      <span style={{ ...styles.star, top: "250px", right: "-80px", fontSize: "22px", color: "#FFFFFF" }}>✦</span>
      <span style={{ ...styles.star, top: "370px", right: "-40px", fontSize: "18px", color: "#FFFFFF", opacity: 0.5 }}>✧</span>

      {/* Floating 3D Glowing Geometry Cubes */}
      <div style={{ ...styles.floatingCube, top: "40px", right: "-50px", background: "linear-gradient(135deg, rgba(165,243,252,0.9), rgba(192,132,252,0.9))" }} />
      <div style={{ ...styles.floatingCube, bottom: "100px", right: "-70px", background: "linear-gradient(135deg, rgba(251,207,232,0.9), rgba(129,140,248,0.9))", transform: "rotate(25deg)" }} />
      <div style={{ ...styles.floatingCube, bottom: "180px", left: "-90px", background: "linear-gradient(135deg, rgba(206,180,251,0.8), rgba(165,243,252,0.8))", transform: "rotate(-15deg)", width: "20px", height: "20px" }} />

      {/* Custom Purple Kitty Token Container */}
      <div style={styles.kittyContainer}>
        {/* Native Pixel-Art SVG Vector with Palette Background */}
        <svg viewBox="0 0 100 100" style={styles.kittyAsset}>
          <defs>
            <linearGradient id="tokenBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E2E5FF" />
              <stop offset="100%" stopColor="#C4C6FA" />
            </linearGradient>
          </defs>
          {/* Rounded Squircle Token Base Plate */}
          <rect x="0" y="0" width="100" height="100" rx="26" fill="url(#tokenBg)" />
          
          {/* Pixelated Kitty Drawing Base Face (Dark Purple Tone) */}
          <path d="M25 35h10v10H25zm40 0h10v10H65z" fill="#7C63A3" /> {/* Ears Base */}
          <path d="M20 45h60v35H20z" fill="#9D85C7" /> {/* Main Face */}
          <path d="M25 45h50v30H25z" fill="#B39CD9" /> {/* Inner Face Light Highlight */}
          
          {/* Pixel Eyes */}
          <rect x="35" y="55" width="8" height="8" rx="1" fill="#402B63" />
          <rect x="57" y="55" width="8" height="8" rx="1" fill="#402B63" />
          
          {/* Pixel Snout & Smiley Mouth */}
          {/* Pixel Snout & Smiley Mouth */}
          <rect x="46" y="65" width="8" height="2" fill="#402B63" /> {/* Small nose base */}
          <rect x="42" y="67" width="2" height="4" fill="#402B63" /> {/* Left cheek smile corner */}
          <rect x="56" y="67" width="2" height="4" fill="#402B63" /> {/* Right cheek smile corner */}
          <rect x="44" y="71" width="12" height="2" fill="#402B63" /> {/* Bottom scoop of the smile */}
          
          {/* Blush Details */}
          <rect x="29" y="63" width="6" height="4" fill="#ECA3C6" opacity="0.8" />
          <rect x="65" y="63" width="6" height="4" fill="#ECA3C6" opacity="0.8" />
        </svg>
      </div>
    </>
  );

  // ---------------- RESULT SCREEN (SHOWING TIPS) ----------------
  if (finished && showTips) {
    return (
      <div style={styles.main}>
        <div style={styles.topHeaderSection}>
          <h1 style={styles.topHeaderTitle}>LifeLens</h1>
          <p style={styles.topHeaderSubtitle}>Discover your emotional and social behavior patterns</p>
          <div style={styles.progressBar}>
            <div style={{ width: "100%", height: "10px", backgroundColor: "#2DD4BF" }} />
          </div>
        </div>

        <div style={styles.appContainer}>
          <AestheticOverlay />
          <div style={styles.card}>
            <h2 style={{ fontSize: "24px", marginBottom: "15px", color: "#FFFFFF", fontWeight: "700", textAlign: "center" }}>
              Suggestions for You 💡
            </h2>
            <p style={{ color: "#EAEFFF", lineHeight: "1.7", fontSize: "15px", marginBottom: "30px", textAlign: "left" }}>
              {tipsText}
            </p>
            <button
              style={{ ...styles.button, backgroundColor: "#4A4E69", color: "#FFFFFF", textAlign: "center", width: "100%" }}
              onClick={() => setShowTips(false)}
            >
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- RESULT SCREEN ----------------
  if (finished) {
    return (
      <div style={styles.main}>
        <div style={styles.topHeaderSection}>
          <h1 style={styles.topHeaderTitle}>LifeLens</h1>
          <p style={styles.topHeaderSubtitle}>Discover your emotional and social behavior patterns</p>
          <div style={styles.progressBar}>
            <div style={{ width: "100%", height: "10px", backgroundColor: "#2DD4BF" }} />
          </div>
        </div>

        <div style={styles.appContainer}>
          <AestheticOverlay />
          <div style={styles.card}>
            <h2 style={{ fontSize: "26px", marginBottom: "10px", color: "#FFFFFF", fontWeight: "700", textAlign: "center" }}>
              Analysis Complete 🎉
            </h2>

            <div style={{ marginTop: "25px", lineHeight: "1.8", textAlign: "left" }}>
              <p style={{ fontSize: "16px", color: "#FFFFFF" }}>{result}</p>
              <p style={{ marginTop: "20px", color: "#FFFFFF" }}>
                <strong>People You Attract:</strong><br />
                <span style={{ color: "#E2E7FF" }}>{attract}</span>
              </p>
              <p style={{ marginTop: "20px", color: "#FFFFFF" }}>
                <strong>Future Pattern:</strong><br />
                <span style={{ color: "#E2E7FF" }}>{future}</span>
              </p>
            </div>

            <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "30px" }}>
              <button
                style={{ ...styles.button, backgroundColor: "#4A4E69", color: "#FFFFFF", textAlign: "center", flex: 1 }}
                onClick={() => setShowTips(true)}
              >
                Suggestions 💡
              </button>
              <button
                style={{ ...styles.button, backgroundColor: "rgba(255, 255, 255, 0.25)", color: "#FFFFFF", textAlign: "center", flex: 1, border: "1px solid rgba(255, 255, 255, 0.4)" }}
                onClick={() => {
                  setCurrentQuestion(0);
                  setFinished(false);
                  setAnswers([]);
                  setHovered(null);
                  setShowTips(false);
                }}
              >
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- QUIZ SCREEN ----------------
  return (
    <div style={styles.main}>
      <div style={styles.topHeaderSection}>
        <h1 style={styles.topHeaderTitle}>LifeLens</h1>
        <p style={styles.topHeaderSubtitle}>Discover your emotional and social behavior patterns</p>
        <div style={styles.progressBar}>
          <div
            style={{
              width: `${progress}%`,
              height: "10px",
              backgroundColor: "#2DD4BF",
              transition: "width 0.4s ease",
            }}
          />
        </div>
      </div>

      <div style={styles.appContainer}>
        <AestheticOverlay />

        <p style={{ fontSize: "14px", color: "#4A4E69", marginBottom: "15px", fontWeight: "600", letterSpacing: "0.2px" }}>
          Question {currentQuestion + 1} of {questions.length}
        </p>

        <div style={styles.card}>
          <h2 style={{ marginTop: "0px", fontSize: "23px", lineHeight: "1.5", fontWeight: "700", color: "#FFFFFF", marginBottom: "28px", textAlign: "center" }}>
            {questions[currentQuestion].question}
          </h2>

          <div style={styles.options}>
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                style={{
                  ...styles.button,
                  backgroundColor: hovered === index ? "#3A3E59" : "#4A4E69",
                  transform: hovered === index ? "translateY(-2px)" : "translateY(0)",
                  boxShadow: hovered === index ? "0 6px 20px rgba(0, 0, 0, 0.15)" : "none",
                  transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => handleAnswer(option.trait)}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- STYLES OBJECT WITH EMBEDDED EFFECT PARAMETERS ----------------
const styles = {
  main: {
    background: "linear-gradient(180deg, #A2A9D6 0%, #C4CAEC 45%, #FBF1E9 100%)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    padding: "0px 20px 60px 20px",
    position: "relative",
    overflowX: "hidden"
  },

  topHeaderSection: {
    width: "100vw",
    backgroundColor: "rgba(66, 71, 105, 0.88)",
    backdropFilter: "blur(12px)",
    textAlign: "center",
    padding: "24px 20px 20px 20px",
    boxSizing: "border-box",
    borderBottom: "1px solid rgba(255, 255, 255, 0.12)"
  },

  topHeaderTitle: {
    fontSize: "36px",
    margin: "0 0 4px 0",
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: "-0.5px"
  },

  topHeaderSubtitle: {
    color: "#D2D6EE",
    margin: "0 0 16px 0",
    fontSize: "14px",
    fontWeight: "400",
    letterSpacing: "0.2px"
  },

  progressBar: {
    width: "100%",
    maxWidth: "520px",
    height: "10px",
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: "20px",
    overflow: "hidden",
    margin: "0 auto"
  },

  appContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    maxWidth: "520px",
    marginTop: "55px",
    position: "relative",
    zIndex: 2
  },

  card: {
    backgroundColor: "rgba(133, 162, 213, 0.94)",
    padding: "40px 32px",
    borderRadius: "32px",
    width: "100%",
    boxShadow: "0 25px 55px rgba(50, 54, 80, 0.16)",
    boxSizing: "border-box",
    border: "1px solid rgba(255, 255, 255, 0.7)",
    position: "relative"
  },

  options: {
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },

  button: {
    padding: "18px 24px",
    border: "none",
    borderRadius: "24px",
    color: "#FFFFFF",
    fontSize: "15px",
    cursor: "pointer",
    fontWeight: "500",
    textAlign: "left"
  },

  /* --- SPECIFIED GRAPHIC DECORATIVE PROPERTIES --- */
  star: {
    position: "absolute",
    pointerEvents: "none",
    userSelect: "none",
    filter: "drop-shadow(0 0 6px rgba(255, 255, 255, 0.9))",
    zIndex: 1
  },

  floatingCube: {
    position: "absolute",
    width: "26px",
    height: "26px",
    borderRadius: "8px",
    boxShadow: "0 8px 20px rgba(90, 95, 130, 0.2)",
    filter: "blur(0.5px)",
    pointerEvents: "none",
    opacity: 0.9,
    zIndex: 1
  },

  kittyContainer: {
    position: "absolute",
    bottom: "-28px",
    right: "-12px",
    width: "76px",
    height: "76px",
    borderRadius: "24px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0 12px 28px rgba(56, 60, 88, 0.35)",
    border: "2px solid rgba(255, 255, 255, 0.85)",
    backgroundColor: "transparent", 
    overflow: "hidden", 
    zIndex: 10
  },

  kittyAsset: {
    width: "100%",
    height: "100%",
    display: "block"
  }
};

export default App;