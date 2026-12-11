Day 01 — The Ultimate React Native Series: Fundamentals Introduction of React Native
Day 01
 Beginner Level
 3 Hours Learning Plan


Welcome to Day 01 of your React Native Developer journey!

Aaj se hum React Native ko zero se seekhna start karenge. Hamara objective sirf code likhna nahi hai, balki ek professional developer ki tarah sochna, applications build karna aur technical interviews ke liye prepare hona hai.

Today's main goal: Understand what React Native is, how it works, why companies use it, and how it differs from HTML, CSS, JavaScript, React and native Android/iOS development.
1. Learning objectives
By the end of today's lesson, you should be able to:
1. Explain what React Native is.
2. Understand the difference between mobile apps and websites.
3. Understand native Android and iOS development.
4. Understand the relationship between JavaScript, React and React Native.
5. Identify React Native's advantages and limitations.
6. Understand native components such as View, Text and Image.
7. Understand the basic structure of a React Native component.
8. Create and understand your first simple React Native screen.
9. Explain basic React Native concepts in an interview.
Today's study schedule
Theory and fundamentals

60 minutes



Practical coding

60 minutes



Exercises, interview and revision

60 minutes




2. Official documentation references
Humari learning mein official documentation primary source hogi.
Documentation	What to learn
React Native Official Website	Introduction
Core Components	Native components
React Fundamentals	Components, JSX, props and state
Getting Started	Learning prerequisites
Native Platform	Native platform integration
Expo Documentation	React Native development framework

Technical references checked: November 13, 2026. Official documentation takes priority over older tutorials and books.

PART 1 — Introduction to Mobile App Development
3. What is mobile app development?
Simple definition: Mobile app development ek process hai jisme hum smartphones aur tablets ke liye applications create karte hain.

Examples:










Messaging application

Messages, calls, notifications.











Shopping application

Products, cart, payments.











Navigation application

Maps, GPS, directions.











Finance application

Expenses, income, reports.


Mobile applications ke types
Generally, mobile applications develop karne ke three approaches hain.

A. Native App Development

Native development mein Android aur iOS ke liye separate technologies use hoti hain.
- Android: Kotlin or Java.
- iOS: Swift or Objective-C.
Example: Agar aap Android aur iOS dono applications banana chahte hain, toh traditionally aapko separate platform-specific implementations maintain karni pad sakti hain.

B. Cross-Platform App Development

Is approach mein shared codebase se multiple platforms ke liye applications develop ki jaati hain.

Examples:
- React Native
- Flutter
- .NET MAUI
C. Hybrid/Web-based App Development

Is approach mein web technologies ko use karke mobile application-like experience create kiya jata hai, often through a WebView.

Examples include applications built using Capacitor.
Difference
Feature	Native	Cross-platform	Web-based hybrid
Code sharing	Usually less	Usually high	High
Platform APIs	Direct	Through framework/APIs	Often through plugins
UI rendering	Native	Depends on framework	Primarily web content
Technologies	Kotlin, Swift	React Native, Flutter	HTML, CSS, JS

Important: Cross-platform ka matlab yeh nahi hai ki har platform par exactly same code aur same UI behavior hoga. Platform-specific differences still matter.
4. What is React Native?
Important concept
Definition:

React Native is an open-source framework for building native mobile applications using React and JavaScript.

Simple Hinglish:

React Native ek framework hai jiske through hum JavaScript aur React concepts use karke Android aur iOS applications develop kar sakte hain.

For example:

Suppose you want to build a shopping application.

Without React Native, you might develop:
- Android app using Kotlin.
- iOS app using Swift.
With React Native, you can share a substantial amount of your application code between Android and iOS.








medium.com


WHAT — What does React Native do?
React Native allows developers to:
- Build mobile application interfaces.
- Create reusable components.
- Handle user interactions.
- Connect applications to APIs.
- Access device capabilities through native APIs and libraries.
- Build applications for Android and iOS.
WHY — Why do we need React Native?
Imagine you're building an e-commerce application.

You need:
1. Login screen.
2. Product listing.
3. Shopping cart.
4. Payment screen.
5. User profile.
If you build everything separately for Android and iOS, you may have to maintain two implementations.

React Native allows you to share much of the application logic and UI code.

Benefits:
- Code reuse.
- Faster development for many projects.
- JavaScript ecosystem.
- Reusable React components.
- Access to native platform functionality.
- Hot/Fast Refresh development workflow.
HOW — How does it work?
At a beginner level, understand this flow:
Your React Native code

JavaScript + JSX + React

React Native runtime and rendering system

Coordinates UI updates and native integration

Android

Native Android UI


iOS

Native iOS UI




This is a simplified mental model, not a complete internal architecture diagram. React Native's modern New Architecture includes components such as Fabric, JSI and TurboModules.
Real-life analogy 1: Restaurant
Imagine a restaurant:
- Customer = User.
- Waiter = Application interface.
- Kitchen = Native platform.
- Order = User interaction.
- Prepared food = Result displayed to the user.
React Native helps coordinate the application UI and native platform functionality.
Real-life analogy 2: Translator
Imagine a person who understands Hindi and English.

You give instructions in one language, and the person communicates the appropriate information to another environment.

Similarly, React Native allows you to describe UI using React and JavaScript while the framework integrates with platform-native UI.

Remember: React Native is not simply translating JavaScript into Kotlin or Swift. Its rendering system creates and updates native UI elements.
5. React Native vs React vs JavaScript
Yeh difference bahut important hai.
JavaScript
Programming language

Application logic, variables, functions, conditions, data handling.


React
UI library

Components, JSX, props, state and declarative user interfaces.


React Native
Mobile application framework

Uses React concepts and native components to create mobile applications.


Example:
- JavaScript is the language.
- React provides a way to organize user interfaces.
- React Native provides mobile-specific components and platform integration.
React vs React Native
React (Web)	React Native
Primarily web interfaces	Native mobile interfaces
HTML elements	Native components
CSS	JavaScript-based styling
Browser DOM	Native platform UI
~~~
<div>	<View>
<p>	<Text>
<!-- <img>	<Image> -->
<button>	<Pressable> or <Button>
~~~

Remember: React Native does not use HTML tags such as div, p or h1 to construct its native mobile UI.
6. React Native vs HTML and CSS
Aapko HTML aur CSS already aata hai. Isliye hum dono ko compare karenge.
HTML/CSS	React Native
div	View
p	Text
img	Image
input	TextInput
button	Pressable
display: flex	display: 'flex'
background-color	backgroundColor
font-size	fontSize

Example:

HTML:
<div class="container">
  <p>Hello World</p>
</div>


React Native:
import { View, Text } from 'react-native';

function App() {
  return (
    <View>
      <Text>Hello World</Text>
    </View>
  );
}

export default App;


Yahan:
- View ek container hai.
- Text text display karta hai.
- App hamara component hai.
- return batata hai ki component kya UI render karega.
React Native mein text ko normally Text component ke andar hi render karna hota hai.

PART 2 — Understanding React Native Fundamentals
7. Important prerequisites
Before writing React Native code, let's understand five basic programming terms.
7.1 What is a programming language?
Programming language ek language hoti hai jiske through hum computer ko instructions dete hain.

Example:
console.log("Hello World");


This instruction tells JavaScript to display Hello World in the console.
7.2 What is a variable?
Variable ek container ki tarah hota hai jisme hum data store karte hain.
let userName = "Rahul";

console.log(userName);


Explanation:
- let creates a variable.
- userName is the variable name.
- = assigns a value.
- "Rahul" is a string.
- console.log() displays the value.
7.3 What is a function?
Function reusable instructions ka group hota hai.
function sayHello() {
  console.log("Hello!");
}

sayHello();


Jab hum sayHello() call karte hain, function execute hota hai.
7.4 What is a library?
Library pre-written code ka collection hota hai jo developers ko specific tasks perform karne mein help karta hai.

Example: React is a JavaScript library.
7.5 What is a framework?
Framework ek structured development environment provide karta hai jisme application build karne ke liye tools, APIs aur conventions milte hain.

React Native ek framework hai.

8. What are components?
Core React concept
WHAT: Component UI ka reusable building block hota hai.

WHY: Agar hum ek hi design ko multiple screens par use karte hain, toh har jagah same code repeat karna unnecessary hai.

HOW: Hum ek component banate hain aur usko different locations par reuse karte hain.
Real-life example
Imagine ek shopping application:
- Header
- Product Card
- Search Bar
- Shopping Cart
- Bottom Navigation
Har section ko separate component mein organize kiya ja sakta hai.








behance.net


Example:
import { View, Text } from 'react-native';

function WelcomeMessage() {
  return (
    <View>
      <Text>Welcome to React Native!</Text>
    </View>
  );
}

export default WelcomeMessage;


Explanation:
1. import React Native components ko available karta hai.
2. function WelcomeMessage() ek function component define karta hai.
3. return UI describe karta hai.
4. View container create karta hai.
5. Text message display karta hai.
6. export default component ko doosri files mein use karne deta hai.
Professional rule: Component names PascalCase mein likho, jaise WelcomeMessage, ProductCard, LoginScreen.
9. What is JSX?
WHAT: JSX ka full form JavaScript XML hai. Yeh JavaScript ke andar HTML-like syntax mein UI describe karne ka tarika hai.

WHY: JSX UI code ko readable aur understandable banata hai.

HOW: Hum JavaScript function ke andar JSX return karte hain.

Example:
function App() {
  return (
    <View>
      <Text>Hello World</Text>
    </View>
  );
}


Yahan <View> aur <Text> JSX syntax hain.

Important points:
- JSX looks similar to HTML, but it is not HTML.
- JSX tags must be properly closed.
- A component returns a React element description.
- JavaScript expressions can be written inside {}.
Example:
const name = "Rahul";

function App() {
  return (
    <View>
      <Text>Hello {name}</Text>
    </View>
  );
}


Output:
Hello Rahul

10. React Native Core Components
React Native provides built-in components for creating mobile application interfaces.










1. View

Container component. Multiple components ko group aur arrange karne ke liye use hota hai.

Web equivalent: div.













2. Text

Screen par text display karne ke liye.

Web equivalent: p, span.













3. Image

Images display karne ke liye.

Web equivalent: img.













4. TextInput

User se text input receive karne ke liye.

Web equivalent: input.













5. ScrollView

Scrollable content display karne ke liye.













6. Pressable

Touchable and interactive UI elements create karne ke liye.



Official reference: React Native Components and APIs.
11. What is styling in React Native?
HTML mein hum CSS use karte hain. React Native mein hum JavaScript objects ke through styling define karte hain.

Example:

HTML/CSS:
.container {
  background-color: blue;
  padding: 20px;
}


React Native:
const styles = {
  container: {
    backgroundColor: 'blue',
    padding: 20,
  },
};


Notice these differences:
- CSS property: background-color
- React Native property: backgroundColor
- CSS property: font-size
- React Native property: fontSize
React Native generally uses Flexbox for layout. Its default flexDirection is column, unlike the web's usual row default.

Example:
<View style={{
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
}}>
  <Text>Hello!</Text>
</View>


- flex: 1 allows the container to occupy available space.
- justifyContent: 'center' centers children along the main axis.
- alignItems: 'center' centers children along the cross axis.
Official reference: React Native Flexbox.
12. What are props and state? (Introduction)
These are two fundamental React concepts. In-depth implementation will come in their dedicated lessons.
Props
Props means properties.

Parent component se child component ko data pass karne ke liye props use hote hain.
function UserProfile(props) {
  return (
    <View>
      <Text>{props.name}</Text>
    </View>
  );
}


Usage:
<UserProfile name="Rahul" />


Output: Rahul

Real-life analogy: Kisi employee ko ID card dena. ID card mein uska name aur employee number hota hai. Component ko bhi props ke through information milti hai.
State
State component ka changing data hota hai.

Example:
- Shopping cart item count.
- Like button status.
- Login form values.
- Counter value.
React mein state change hone par React component ko dobara render kar sakta hai.

Example preview:
const [count, setCount] = useState(0);


Isko detail mein hum State and useState ke lesson mein implement karenge.

PART 3 — Practical Implementation
13. Your first React Native application
Practical coding
Ab hum ek simple welcome screen banayenge.

Since this is an introduction lesson, we will use Expo Snack in the browser. Iske liye abhi Windows laptop par Android Studio install karne ki zarurat nahi hai.

Open: Expo Snack — Online React Native Editor








deliciousbrains.com


Step 1 — Open Expo Snack
1. Website open karo.
2. New Snack create karo.
3. App.js file open karo.
4. Existing code replace karo.
5. Neeche diya code paste karo.
6. Android preview available ho toh check karo.
Step 2 — Project structure
For this simple example:
MyFirstApp/
│
└── App.js


App.js hamari main application component file hai.
Step 3 — Complete code

import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Welcome to React Native!
      </Text>

      <Text style={styles.description}>
        My mobile development journey starts today.
      </Text>

      <Text style={styles.footer}>
        Day 01 - Learning React Native
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#2563EB',
    textAlign: 'center',
    marginBottom: 15,
  },

  description: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
    marginBottom: 20,
  },

  footer: {
    fontSize: 14,
    color: '#777777',
  },
});

export default App;



Step 4 — Line-by-line explanation
Line 1
import React from 'react';


React library ko import kar rahe hain. JSX ko transform karne ke liye modern tooling automatic runtime use kar sakti hai, isliye har project mein React ka explicit import technically required nahi hota. Yahan beginner understanding ke liye import rakha hai.

Lines 3–7
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';


React Native ke three exports import kiye:
- View: Container.
- Text: Text display.
- StyleSheet: Styles organize karne ke liye.
Line 9
function App() {


App naam ka function component create kiya.

Line 10
return (


Component ka UI return kar rahe hain.

Line 11
<View style={styles.container}>


Screen ka main container create kiya. style prop mein hum styles.container pass kar rahe hain.

Lines 12–14
<Text style={styles.heading}>
  Welcome to React Native!
</Text>


Heading display kar rahe hain.

Lines 16–18
<Text style={styles.description}>
  My mobile development journey starts today.
</Text>


Description display kar rahe hain.

Lines 20–22

Footer text display kar rahe hain.

Lines 26–54
const styles = StyleSheet.create({
  // Styles
});


Yahan hum styling object create kar rahe hain.

Important properties:
Property	Meaning
flex: 1	Available container space occupy karta hai
backgroundColor	Background colour
justifyContent	Main-axis alignment
alignItems	Cross-axis alignment
padding	Inner spacing
fontSize	Text size
fontWeight	Text thickness
marginBottom	Bottom outer spacing

Final line
export default App;


App component ko default export kar rahe hain.
Expected output

Welcome to React Native!
My mobile development journey starts today.

Day 01 - Learning React Native


14. Three practical coding examples
Example 1 — Beginner: Personal introduction card
What: A simple card displaying a person's name and profession.
import { View, Text } from 'react-native';

function App() {
  return (
    <View>
      <Text>My Name: Rahul</Text>
      <Text>Profession: Student</Text>
      <Text>Goal: React Native Developer</Text>
    </View>
  );
}

export default App;


Try changing the name and profession.
Example 2 — Intermediate: Product information card
What: Shopping application mein product information display karna.
import { View, Text } from 'react-native';

function App() {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        Wireless Headphones
      </Text>

      <Text style={{ fontSize: 18, color: 'green' }}>
        Price: ₹1,999
      </Text>

      <Text>Rating: 4.5 / 5</Text>

      <Text>Availability: In Stock</Text>
    </View>
  );
}

export default App;


Yahan hum multiple Text components ko ek View ke andar group kar rahe hain.
Example 3 — Real-world: Login screen design
What: Ek basic login interface create karna.
import {
  View,
  Text,
  TextInput,
  Pressable,
} from 'react-native';

function App() {
  return (
    <View style={{ flex: 1, padding: 25, justifyContent: 'center' }}>

      <Text style={{ fontSize: 28, fontWeight: 'bold' }}>
        Login
      </Text>

      <TextInput
        placeholder="Enter your email"
        keyboardType="email-address"
        style={{
          borderWidth: 1,
          padding: 12,
          marginTop: 20,
          borderRadius: 8,
        }}
      />

      <TextInput
        placeholder="Enter your password"
        secureTextEntry
        style={{
          borderWidth: 1,
          padding: 12,
          marginTop: 15,
          borderRadius: 8,
        }}
      />

      <Pressable
        onPress={() => console.log('Login pressed')}
        style={{
          backgroundColor: 'blue',
          padding: 15,
          marginTop: 20,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          Login
        </Text>
      </Pressable>

    </View>
  );
}

export default App;


Important: Yeh sirf UI demonstration hai. Abhi actual authentication, API request, password validation ya secure login implement nahi hua hai.
What did we learn from these examples?
- View creates containers.
- Text displays text.
- TextInput receives user input.
- Pressable handles touch interactions.
- style controls appearance.
- onPress responds to user actions.

PART 4 — How React Native Works Behind the Scenes
15. Basic working architecture
Jab aap React Native application run karte ho, toh kya hota hai?

Let's understand step by step.








linkedin.com


Step 1 — JavaScript code
Developer JavaScript aur JSX likhta hai.

Example:
<Text>Hello World</Text>


Step 2 — React processes the component tree
React components aur unke relationships ko manage karta hai.
Step 3 — React Native rendering
React Native ka renderer UI description ko native platform UI elements ke saath coordinate karta hai.
Step 4 — Native platform
Android aur iOS apne platform ke UI systems ke through elements display karte hain.
Step 5 — User interaction
User button press karta hai, text input karta hai ya screen scroll karta hai.

React Native application appropriate event handling aur UI updates perform karti hai.
Important technical terms
Term	Simple meaning
JavaScript Engine	JavaScript execute karne wala engine
Hermes	React Native ke liye optimized JavaScript engine
Fabric	Modern React Native rendering system
JSI	JavaScript aur native code ke beech interface
TurboModules	Native modules access karne ka modern system
Fast Refresh	Development ke dauran changes quickly reflect karna

Abhi in terms ko memorize karne ki zarurat nahi. Inka detailed architecture hum advanced lessons mein cover karenge.

PART 5 — Advantages and Limitations
16. Advantages of React Native
1. Code sharing: Android aur iOS ke liye substantial code reuse.
2. Reusable components: Same UI components multiple screens par use kar sakte hain.
3. JavaScript ecosystem: JavaScript libraries aur tools ka benefit.
4. Faster development: Fast Refresh development workflow.
5. Native integration: Device features aur platform APIs access kar sakte hain.
6. Community: Large open-source ecosystem.
17. Limitations of React Native
1. Platform-specific implementation kabhi-kabhi required hoti hai.
2. Kuch specialized native features ke liye native code ki zarurat pad sakti hai.
3. Third-party dependencies ki compatibility check karni hoti hai.
4. Complex animations aur performance-sensitive screens ko carefully optimize karna padta hai.
5. Android aur iOS ke UI behaviors ko test karna important hai.
Professional insight: React Native har project ke liye automatically best choice nahi hota. Technology selection project requirements, performance needs, platform integrations, team expertise aur maintenance costs par depend karti hai.

PART 6 — Common Mistakes and Debugging
18. Five important beginner mistakes
Mistake 1: Using HTML tags
Incorrect
<div>
  <p>Hello World</p>
</div>


Problem: div and p are web elements, not React Native core components.
Correct
<View>
  <Text>Hello World</Text>
</View>


Mistake 2: Writing text directly inside View
Incorrect:
<View>
  Hello World
</View>


Correct:
<View>
  <Text>Hello World</Text>
</View>


Mistake 3: Incorrect component names
Incorrect:
<text>Hello</text>


Correct:
<Text>Hello</Text>


Core component names are case-sensitive.
Mistake 4: Using regular CSS property names
Incorrect:
{
  background-color: 'blue'
}


Correct:
{
  backgroundColor: 'blue'
}


Mistake 5: Forgetting to close components
Incorrect:
<View>
  <Text>Hello
</View>


Correct:
<View>
  <Text>Hello</Text>
</View>


Additional debugging tips
- Read the first meaningful error message.
- Check import statements.
- Verify component names and capitalization.
- Check JSX opening and closing tags.
- Check the terminal and Expo Snack error panel.
- Change one thing at a time when debugging.

PART 7 — Professional Development Best Practices
19. Best practices you should follow from Day 1
Practice	What you should do
Naming	Use meaningful component names
Components	Keep components reusable
Code formatting	Maintain consistent indentation
Styling	Prefer organized StyleSheet objects
Accessibility	Add meaningful labels to interactive controls
Performance	Avoid unnecessary rendering and heavy work
Compatibility	Test Android and iOS behavior
Security	Never expose private API keys in client code
Type safety	Learn TypeScript as you progress
Debugging	Understand errors instead of blindly copying fixes

Example of clean coding
Avoid:
function a() {
  return <View><Text>Hi</Text></View>;
}


Prefer:
function WelcomeScreen() {
  return (
    <View>
      <Text>Welcome!</Text>
    </View>
  );
}


Code readable hona chahiye, sirf executable nahi.

PART 8 — Related Concepts and Learning Progression
20. How today's concepts connect to future lessons
Your learning progression will gradually build on today's fundamentals.
1. Day 01 — Introduction to React Native
   Current lesson
   Understand React Native and its fundamentals.
2. JavaScript Fundamentals
   
   Variables, data types, functions, arrays, objects, conditions and loops.
3. React Fundamentals
   
   Components, JSX, props, state and hooks.
4. React Native Components
   
   View, Text, Image, TextInput, ScrollView and Pressable.
5. Styling and Layout
   
   StyleSheet, Flexbox, dimensions and responsive UI.
6. Real Mobile Applications
   
   Navigation, API integration, storage, authentication and projects.

We will follow the actual daily topics you provide rather than automatically changing your learning sequence.

PART 9 — Exactly 15 Practice Exercises
15 exercises
Ab aapki real learning start hoti hai!

Important: Main abhi complete solutions nahi de raha. Pehle khud attempt karna hai. Agar mistake hoti hai, koi problem nahi. Main aapka code review karke Hinglish mein explain karunga.
Level 1 — Beginner (Exercises 1–5)
Exercise 01 — Understanding React Native

Explain React Native in your own words.
- Expected behavior: Explain what it is and why developers use it.
- Requirements: Write at least five points.
- Hint: Think about Android, iOS and JavaScript.
- Success criteria: Explain React Native without copying the definition.
  
  Exercise 02 — Identify the technologies
Identify the purpose of JavaScript, React and React Native.
- Expected behavior: Correctly distinguish all three.
- Requirements: Give one real-world example for each.
- Hint: Language, UI library and mobile framework.
- Success criteria: Explain their relationship.
  
  Exercise 03 — Your first component
Create a component called MyProfile.
- Expected behavior: Display your name.
- Requirements: Use View and Text.
- Hint: Start with function MyProfile().
- Success criteria: The component renders your name.
  
  Exercise 04 — Personal information screen
Create a screen displaying:
- Name
- Age
- Profession
- Learning goal
- Requirements: Use four Text components.
- Hint: Put everything inside one View.
- Success criteria: All information appears correctly.
  
  Exercise 05 — Basic styling
Style your personal information screen.
- Expected behavior: Add background colour, font size and spacing.
- Requirements: Use StyleSheet.
- Hint: Try backgroundColor, fontSize and padding.
- Success criteria: The screen is visually organized.

Level 2 — Intermediate (Exercises 6–10)
Exercise 06 — Welcome screen

Create a welcome screen with a heading, description and footer.
- Expected behavior: Display three different text sections.
- Requirements: Use View, Text and StyleSheet.
- Hint: Use justifyContent and alignItems.
- Success criteria: Content is centered.
  
  Exercise 07 — Product card
Build a shopping product card.
- Expected behavior: Display product name, price, rating and availability.
- Requirements: Use nested View and Text components.
- Hint: Group related information together.
- Success criteria: All product details display correctly.
  
  Exercise 08 — Create an image screen
Display a profile image with a name and description.
- Expected behavior: Show an image and two text elements.
- Requirements: Use Image, View and Text.
- Hint: Explore the source prop and image dimensions.
- Success criteria: Image renders without errors.
  
  Exercise 09 — Login UI
Build a login interface with:
- Email field
- Password field
- Login button
- Expected behavior: Display all three elements.
- Requirements: Use TextInput and Pressable.
- Hint: Explore secureTextEntry and onPress.
- Success criteria: Both fields and the button render correctly.
  
  Exercise 10 — Debugging challenge
Find and correct the following code:
import { View, Text } from 'react-native';

function App() {
  return (
    <View>
      <div>
        <Text>Hello World</Text>
      </div>

      <Text>Welcome
    </View>
  );
}

export default App;


- Expected behavior: Correctly display both messages.
- Requirements: Fix all JSX and component errors.
- Hint: Think about native components and closing tags.
- Success criteria: Code runs without JSX errors.

Level 3 — Advanced and Real-World (Exercises 11–15)
Exercise 11 — E-commerce home screen

Create a basic shopping home screen.
- Expected behavior: Display a header, search field and three product cards.
- Requirements: Use reusable components where possible.
- Hint: Think about how real shopping apps organize their UI.
- Success criteria: All sections display properly.
  
  Exercise 12 — Student dashboard
Create a student dashboard showing:
- Student name
- Course name
- Completed lessons
- Pending lessons
- Expected behavior: Present all information in an organized layout.
- Requirements: Use multiple View and Text components.
- Hint: Group information into separate sections.
- Success criteria: Dashboard is readable and structured.
  
  Exercise 13 — Reusable profile card
Design a reusable profile card component.
- Expected behavior: Display different profile information in multiple cards.
- Requirements: Use a component and props.
- Hint: One component should work with different data.
- Success criteria: At least three profiles display without duplicating the card's UI code.
  
  Exercise 14 — Responsive layout
Create a screen that works on different device sizes.
- Expected behavior: Maintain readable text and proper spacing.
- Requirements: Use Flexbox and flexible dimensions.
- Hint: Avoid unnecessary fixed widths.
- Success criteria: Test at two different screen sizes.
  
  Exercise 15 — Mini mobile application
Build a personal learning dashboard.
- Expected behavior: Display your learning title, current day, completed topics and upcoming topics.
- Requirements: Use components, styling and organized sections.
- Hint: Think about a real learning-tracker application.
- Success criteria: Build a complete static mobile screen and explain its structure.


PART 10 — Mini Project
21. Project: My Developer Profile App
Today's mini project










Project objective
Aaj hum ek simple mobile developer profile application design karenge.
Real-world use case
Imagine a developer portfolio application jahan user apni information, skills aur career goals display karta hai.
Requirements
1. Profile heading.
2. Developer name.
3. Current profession.
4. Skills section.
5. Learning goal.
6. Professional styling.
Project structure
DeveloperProfile/
│
└── App.js


Implementation code

import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Developer Profile
      </Text>

      <View style={styles.card}>

        <Text style={styles.name}>
          My Name
        </Text>

        <Text style={styles.profession}>
          Aspiring React Native Developer
        </Text>

        <Text style={styles.sectionTitle}>
          My Skills
        </Text>

        <Text style={styles.skills}>
          HTML | CSS | JavaScript
        </Text>

        <Text style={styles.sectionTitle}>
          My Goal
        </Text>

        <Text style={styles.goal}>
          Become a professional
          React Native Developer.
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2FF',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#1E3A8A',
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 15,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  profession: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 25,
  },

  skills: {
    fontSize: 15,
    marginTop: 10,
  },

  goal: {
    fontSize: 15,
    marginTop: 10,
    lineHeight: 23,
  },
});

export default App;



Testing checklist
- [ ] App opens successfully.
- [ ] Developer Profile heading is visible.
- [ ] Name and profession appear.
- [ ] Skills section appears.
- [ ] Goal section appears.
- [ ] Background and card styling work.
- [ ] No JSX errors.
Possible improvements for future lessons
- Add profile image.
- Use props to display different profiles.
- Add state to update information.
- Add navigation.
- Store profile data.
- Connect a backend API.

PART 11 — React Native Interview Preparation
22. Ten interview questions and answers
Interview preparation
All questions and answers below are in English, as required for interview practice.
Beginner level
Q1. What is React Native?

Answer:

React Native is an open-source framework for building native mobile applications using React and JavaScript. It allows developers to share application code across Android and iOS while rendering platform-native user interfaces.

Q2. What is the difference between React and React Native?

Answer:

React is a JavaScript library for building user interfaces, primarily for web applications. React Native uses React concepts to build native mobile applications using platform-specific components instead of HTML elements.

Q3. What programming language is commonly used with React Native?

Answer:

JavaScript is commonly used with React Native. Developers can also use TypeScript for static type checking and improved maintainability.
Intermediate level
Q4. What are components in React Native?

Answer:

Components are reusable building blocks of an application interface. They allow developers to divide an application into smaller, independent and maintainable pieces.

Q5. What is JSX?

Answer:

JSX is a JavaScript syntax extension that allows developers to describe UI using an HTML-like syntax. It is transformed into JavaScript that React can process.

Q6. What is the purpose of the View component?

Answer:

The View component is a fundamental container used to group and organize other components. It supports styling, Flexbox layout, touch handling and accessibility features.

Q7. Can React Native applications access native device features?

Answer:

Yes. React Native applications can access device features such as cameras, location services and notifications through platform APIs, native modules and compatible third-party libraries.
Advanced and scenario-based
Q8. Does React Native convert JavaScript code into Kotlin and Swift?

Answer:

No. React Native does not simply translate JavaScript into Kotlin or Swift. It uses its rendering system and native integration mechanisms to create and update native platform UI components.

Q9. Can React Native provide the same performance as native applications?

Answer:

React Native can provide excellent performance for many application types. However, actual performance depends on application architecture, rendering complexity, animations, native integrations and implementation quality.

Q10. When would you choose native development instead of React Native?

Answer:

Native development may be preferable when an application requires highly specialized platform integration, advanced platform-specific capabilities, extensive native customization or performance characteristics that are difficult to achieve with a cross-platform framework.

PART 12 — Revision and Knowledge Check
23. Day 01 revision notes
Short summary in Hinglish
Aaj humne seekha ki React Native ek open-source framework hai jiske through JavaScript aur React use karke native mobile applications banayi ja sakti hain.

Humne mobile app development ke approaches, React Native aur React ke differences, components, JSX, styling aur native components ko samjha.

Humne apna first React Native screen banaya aur ek Developer Profile mini project implement kiya.
Five most important takeaways
1. React Native is used to develop native mobile applications.
2. JavaScript is the programming language commonly used with React Native.
3. React provides the component-based UI programming model.
4. View and Text are fundamental React Native components.
5. React Native supports substantial code sharing between Android and iOS.
24. Five revision questions
Try answering these without looking at the lesson.
Knowledge test
0/5 answered

1. What is React Native?

Hint: Think about mobile development and JavaScript.


2. What is the difference between React and React Native?

Hint: Think about web UI versus native mobile UI.


3. What is a component?

Hint: Think about reusable building blocks.


4. Why do we use the View component?

Hint: Think about containers and layout.


5. Does React Native use HTML elements like div and p?

Hint: Think about native components.

Submit my revision answers

PART 13 — Homework and Completion Checklist
25. Day 01 homework
Your homework is to complete these activities independently.
Learning checklist
Your completion progress

0/11



[ ] Understand the definition of React Native.
[ ] Understand Native vs Cross-platform development.
[ ] Explain JavaScript vs React vs React Native.
[ ] Understand View, Text, Image and TextInput.
[ ] Understand JSX and components.
[ ] Understand basic React Native styling.
[ ] Run the first React Native application in Expo Snack.
[ ] Complete the Developer Profile mini project.
[ ] Attempt all 15 practice exercises.
[ ] Answer the 10 interview questions verbally.
[ ] Complete the five revision questions.

26. Learning resources for further study
Read these official resources:
1. Core Components and Native Components
2. React Fundamentals
3. Flexbox Layout
4. React Native Getting Started
5. Practice using Expo Snack

Day 01 — Final Learning Assessment
Your first milestone
Before moving to the next lesson, make sure you can:
- Explain React Native in your own words.
- Differentiate React and React Native.
- Understand the purpose of native components.
- Write a basic function component.
- Use JSX and basic styling.
- Build a simple mobile screen independently.