Day 02 – The Ultimate React Native Series
Prerequisites for React Native Development
Beginner Level
 3 Hours
 Windows 10/11


Welcome to Day 02 of your React Native Developer journey!

In Day 01, we started with the introduction to React Native. Today, we will prepare your computer and understand all the technologies and tools you need before writing your first React Native application.

Today's goal: By the end of this lesson, you should understand the complete React Native development environment, know why each tool is required, and be ready to install the necessary software on your Windows laptop.
1. Learning objectives
By the end of Day 02, you will understand:
1. What prerequisites are required for React Native?
2. What is JavaScript, and why do we need it?
3. What is React, and how is it related to React Native?
4. What are Node.js and npm?
5. What is Expo, and why do beginners use it?
6. What are VS Code, Android Studio and Android SDK?
7. What is an emulator?
8. What is the difference between Expo Go and an Android emulator?
9. How to check whether your development tools are installed correctly.
10. How to prepare your Windows laptop for React Native development.
2. Official documentation
These are the primary learning references for today's lesson.
Technology	Official documentation
React Native	Environment Setup
React	React Learn
JavaScript	MDN JavaScript
Node.js	Node.js
npm	npm Docs
Expo	Expo Docs
VS Code	VS Code Docs
Android Studio	Android Studio


3. Understanding the React Native technology stack
Before installing anything, let's understand how all the technologies work together.








newsletter.pragmaticengineer.com


Imagine you want to build a shopping application like Amazon.

You need different tools for different responsibilities:
Technology	Responsibility
JavaScript	Programming language
React	Builds UI using components
React Native	Creates native mobile interfaces
Expo	Simplifies React Native development
Node.js	Runs JavaScript development tools
npm	Installs JavaScript packages
VS Code	Code editor
Android Studio	Android development tools
Android Emulator	Runs a virtual Android phone

Important: These technologies are connected, but they are not the same thing.

Let's understand them one by one.
4. Prerequisite 1 – JavaScript










Must learn
What is JavaScript?

JavaScript is a programming language used to make websites and applications interactive.

You already know HTML and CSS. Let's compare all three.

Imagine you're building a house:
- HTML = Structure of the house.
- CSS = Design, colors and decoration.
- JavaScript = Electricity, switches and functionality.
For example, consider a login button.
- HTML creates the button.
- CSS makes it beautiful.
- JavaScript decides what happens when someone clicks it.
Why do we need JavaScript for React Native?

React Native uses JavaScript (or TypeScript) to define application logic, handle user interactions, manage data and build interfaces.
JavaScript topics you must learn
Topic	What you will learn
Variables	Store information
Data types	Understand different kinds of data
Operators	Perform calculations and comparisons
Conditions	Make decisions
Loops	Repeat tasks
Functions	Reuse blocks of code
Arrays	Store multiple values
Objects	Store related information
Array methods	Work with collections of data
ES6+	Modern JavaScript features
Destructuring	Extract values from arrays and objects
Spread operator	Copy and combine data
Modules	Organize code into files
Promises	Handle future results
Async/Await	Work with asynchronous operations
Fetch API	Communicate with servers

Practical example
Create a file called app.js.
// Store a user's name
let userName = "Chand";

// Store the user's age
let age = 22;

// Create a function
function introduceUser() {
  console.log("Hello " + userName);
  console.log("My age is " + age);
}

// Call the function
introduceUser();


Expected output:
Hello Chand
My age is 22


Line-by-line explanation
1. let userName = "Chand"; creates a variable and stores a name.
2. let age = 22; stores a number.
3. function introduceUser() creates a reusable function.
4. console.log() displays information in the console.
5. introduceUser(); executes the function.
Real-life example: In a shopping application, JavaScript can calculate the total price of products in your shopping cart.
How much JavaScript do you need?
You don't need to master every advanced JavaScript topic before starting React Native.

However, you should understand variables, functions, conditions, arrays, objects, array methods, modern JavaScript syntax and asynchronous programming.

We will learn these topics properly before moving into advanced React Native development.

5. Prerequisite 2 – React.js








storage.googleapis.com


Must learn
What is React?

React is a JavaScript library used to build user interfaces.

It allows developers to divide an application into small reusable pieces called components.

For example, imagine a shopping application:








maplerootsllc.com


Instead of building the entire screen as one large piece, we can divide it into:
- Header component
- Search component
- Product component
- Shopping cart component
- Bottom navigation component
Each component has its own responsibility.
Important React concepts
Concept	Meaning
Components	Reusable UI building blocks
JSX	Syntax for describing UI
Props	Pass information between components
State	Store changing information
Events	Respond to user actions
Hooks	Use React features in components
useState	Manage component state
useEffect	Synchronize with external systems
Conditional rendering	Display UI based on conditions
Lists and keys	Display collections of data

Practical example
Create a file called Welcome.jsx.
function Welcome() {
  return (
    <h1>Welcome to React!</h1>
  );
}

export default Welcome;


Here:
1. function Welcome() creates a component.
2. return specifies what the component displays.
3. <h1> is JSX syntax describing a heading.
4. export default Welcome makes the component available to other files.
Real-life example: If you create a reusable product card, you can display 20 different products using the same component.

Why learn React before React Native?

Because React Native uses React's component-based approach, props, state, hooks and other React concepts.

One important difference: React builds web interfaces, whereas React Native builds native mobile interfaces.

Official reference: React official learning documentation.

6. Prerequisite 3 – Node.js








pluspng.com


Must install
What is Node.js?

Node.js is a JavaScript runtime.

In simple English, it allows JavaScript to run outside a web browser.

Normally, JavaScript runs inside browsers such as Chrome.

But React Native development requires tools that run on your computer. Node.js makes this possible.
Why do we need Node.js?
We use Node.js to:
- Run development tools.
- Create React Native projects.
- Start development servers.
- Execute JavaScript tooling.
- Support the Expo development environment.
Which version should you install?
Recommendation
 Install the latest Node.js LTS release.

Expo officially requires Node.js LTS for creating projects. 
Expo documentation+1


Download: Node.js official website.
How to check Node.js
Open Windows PowerShell.

Run:
node -v


Example output:
v22.x.x


The actual version may be different depending on the current LTS release.

If a version appears, Node.js is installed and available in your terminal.

7. Prerequisite 4 – npm








devcraftsmen.hashnode.dev


What is npm?

npm stands for Node Package Manager.

It helps you install and manage packages (reusable pieces of software) in your project.

Imagine you are building a shopping app and need a library to display icons.

Instead of creating every icon yourself, you can install an existing package.

That's what npm helps you do.
Important npm commands
Command	Purpose
npm -v	Check npm version
npm install	Install project dependencies
npm install package-name	Install a package
npm uninstall package-name	Remove a package
npm run start	Run a defined start script

Important: npm is normally installed automatically when you install Node.js.

Check it:
npm -v


If a version number appears, npm is available.

8. Prerequisite 5 – Expo








typoniels.dev


Recommended for our learning journey
What is Expo?

Expo is a React Native framework that makes developing Android and iOS applications easier.

Think of React Native as the technology used to build the application, and Expo as a toolkit that simplifies the development process.
Why should beginners use Expo?
Without a framework, configuring a complete mobile development environment can be complicated.

Expo simplifies many tasks:
- Creating projects.
- Running applications.
- Testing applications.
- Accessing native device features.
- Managing development builds.
- Building and distributing applications.
What is Expo Go?








creativelycode.com


Expo Go is a mobile application that lets you test compatible Expo projects on a physical device.

For example:
1. Create a React Native project on your laptop.
2. Start the development server.
3. Scan the QR code using Expo Go.
4. Your application opens on your Android phone.
You can see changes while developing.
Expo Go vs Development Build
Expo Go	Development Build
Good for beginners	Good for serious development
Quick to get started	More configuration
Limited native customization	Supports custom native modules
Shared Expo client	Your own development app

Expo recommends Expo Go for learning and development builds for more advanced projects. 
Expo documentation+1


Official documentation: Expo Documentation.

9. Prerequisite 6 – Visual Studio Code








clubic.com


Must install
What is VS Code?

Visual Studio Code is a code editor.

We will use it to write, edit, organize and debug our React Native application.

Think of it like Microsoft Word, but instead of writing documents, you write programming code.
Why do we need VS Code?
- Write JavaScript code.
- Create React Native components.
- Manage project files.
- Find coding errors.
- Use the integrated terminal.
- Install useful extensions.
Recommended extensions
Extension	Purpose
Prettier	Format code
ESLint	Find coding problems
React Native Tools	React Native debugging support
ES7+ React snippets	Helpful code snippets

These are productivity tools, not mandatory prerequisites.

Download: Visual Studio Code.

10. Prerequisite 7 – Android Studio








developer.android.com


Recommended for Android development
What is Android Studio?

Android Studio is Google's official IDE for Android development.

We will primarily use it to install Android development tools and create virtual Android devices.
Important Android Studio components
1. Android SDK

SDK stands for Software Development Kit.

It contains the tools, libraries and platform components needed to build Android applications.

2. Android Emulator

An emulator is software that behaves like an Android phone on your computer.

You can test your application without connecting a physical phone.

3. Android Virtual Device (AVD)

AVD is the configuration of a virtual Android device, such as its screen size, device model and Android version.








skip.tools


Real-life example:

Suppose you are developing a food delivery application.

You want to test how the app looks on different Android phones.

Instead of purchasing five phones, you can create multiple virtual devices and test your application.
Do you need Android Studio immediately?
Not necessarily.

With Expo Go and a physical Android phone, you can begin learning without installing the complete Android development environment.

However, because our goal is professional React Native development, I recommend installing Android Studio as we progress towards emulators, native development and development builds.

Expo's official setup guide explains both physical-device and emulator workflows. 
Expo documentation+1


Download: Android Studio.

11. Prerequisite 8 – Java Development Kit (JDK)








logos-world.net


What is JDK?

JDK stands for Java Development Kit.

It provides tools required to compile and build Android applications.

When using React Native with native Android development, the Android build system uses Java-related tooling.

The current React Native environment guide recommends JDK 17 and cautions that newer versions may cause compatibility issues. 
React Native


Important: You do not need to become a Java programmer to develop React Native applications.

You only need the appropriate JDK installed for the Android build environment.

12. Other useful prerequisites
There are a few additional concepts you should know.
Tool / concept	Why it matters
Git	Tracks changes in your code
GitHub	Stores and shares projects online
Terminal	Executes development commands
JSON	Common format for exchanging data
REST APIs	Connects your app to servers
TypeScript	Adds static types to JavaScript

We will learn Git, GitHub, APIs and TypeScript at the appropriate stages. You do not need to master all of them today.

13. How everything works together
Let's understand the complete development workflow.








rapidnative.com


1. You write code in VS Code.
2. Node.js runs the development tools.
3. npm manages the required packages.
4. Expo starts the development server.
5. Your application runs on Expo Go or an Android emulator.
6. You test and improve your application.
This is the basic workflow we will use throughout our learning journey.

14. Practical implementation – Prepare your Windows laptop
Now let's prepare your development environment.

Your laptop has:
- RAM: 32 GB
- Storage: 512 GB SSD
- Operating system: Windows
These specifications are suitable for React Native development, including running an Android emulator.
Step 1: Install Node.js








olanetsoft.medium.com


1. Open Node.js website.
2. Download the LTS version for Windows.
3. Run the downloaded installer.
4. Keep the default installation options.
5. Complete installation.
Open PowerShell and run:
node -v
npm -v


Both commands should display version numbers.
Step 2: Install VS Code








y-board.github.io


1. Open VS Code download page.
2. Download the Windows installer.
3. Install VS Code.
4. Open VS Code.
Step 3: Install Expo Go on your Android phone








medium.com


1. Open Google Play Store on your Android phone.
2. Search for Expo Go.
3. Install the application.
You will use it to run your first applications.
Step 4: Install Android Studio








ip-calculator.ru


1. Open Android Studio download page.
2. Download Android Studio.
3. Run the installer.
4. Select Android Studio and Android Virtual Device.
5. Choose the Standard installation.
6. Allow the setup wizard to install the recommended SDK components.
For native Android builds, follow the current Expo guide to select the compatible Android SDK platform and build tools. 
Expo documentation+1


My recommendation: Install Node.js, VS Code and Expo Go first. Android Studio can be installed afterward if you want to avoid configuring everything at once.
Step 5: Verify your installation
Open PowerShell and execute:
node -v
npm -v


If both commands return version numbers, your first two development tools are working.

15. Your first Expo project – A small practical demonstration
Let's understand how we will create React Native applications in future lessons.

Open PowerShell.

Step 1: Navigate to your preferred development folder.

For example:
cd Desktop


Step 2: Create a new Expo project.
npx create-expo-app@latest MyFirstApp


This command creates a new Expo application.

Step 3: Enter your project folder.
cd MyFirstApp


Step 4: Start the development server.
npx expo start


A QR code should appear in your terminal.

Step 5: Open the application.
- Open Expo Go on your Android phone.
- Scan the QR code.
- Make sure your computer and phone are on the same Wi-Fi network.
Your new application should open on your phone.

These commands follow the current Expo project creation and development workflow. 
Expo documentation+1









zenn.dev


Important
 This is a demonstration of the setup process. We will study the project structure and write our own application code in upcoming lessons.

16. Recommended project organization
Create one main folder on your laptop:
React-Native-Learning/
│
├── Day-01/
│   └── Introduction/
│
├── Day-02/
│   └── Prerequisites/
│
├── Day-03/
│   └── JavaScript/
│
├── Practice/
│   ├── JavaScript/
│   └── React/
│
└── Projects/
    ├── Project-01/
    └── Project-02/


This organization will help you keep lessons, exercises and real projects separate.

17. Practical exercises
Complete these exercises to strengthen your understanding.
Beginner level
1. Explain the difference between JavaScript and React.
2. Explain what Node.js does.
3. Find out what npm means.
4. Explain what Expo Go is.
5. Identify the difference between VS Code and Android Studio.
Intermediate level
1. Install Node.js on Windows.
2. Verify Node.js and npm versions.
3. Install VS Code.
4. Install Expo Go on your Android phone.
5. Explain how Expo Go communicates with your development server.
Advanced level
1. Explain the relationship between React, React Native and Expo.
2. Explain why Android SDK is required for native Android builds.
3. Explain the difference between an emulator and a physical device.
4. Explain the difference between Expo Go and a development build.
5. Draw a diagram showing the complete React Native development workflow.

18. Technical interview questions and answers
These are foundational questions that can appear in junior React Native interviews.

Q1. What is React Native?

Answer: React Native is an open-source framework for building native mobile applications using React and JavaScript or TypeScript.

Q2. What is JavaScript?

Answer: JavaScript is a programming language used to implement application logic and interactive functionality.

Q3. What is React?

Answer: React is a JavaScript library for building user interfaces using reusable components.

Q4. What is Node.js?

Answer: Node.js is a JavaScript runtime that allows JavaScript to execute outside a web browser.

Q5. What is npm?

Answer: npm is a package manager used to install and manage JavaScript packages.

Q6. What is Expo?

Answer: Expo is a React Native framework that simplifies mobile application development.

Q7. What is Expo Go?

Answer: Expo Go is a mobile application used to test compatible Expo projects on physical devices.

Q8. What is Android Studio?

Answer: Android Studio is Google's official IDE for Android development.

Q9. What is Android SDK?

Answer: Android SDK is a collection of tools and libraries used to develop and build Android applications.

Q10. What is an Android Emulator?

Answer: An Android Emulator is software that simulates an Android device on a computer.

Q11. Do we need Java to develop React Native applications?

Answer: We don't need to write Java application code for ordinary React Native development, but the JDK is needed for native Android build tooling.

Q12. Can we develop React Native applications on Windows?

Answer: Yes. Windows supports React Native Android development. Building native iOS applications locally requires macOS and Xcode.

19. Common mistakes and debugging
Problem	Possible solution
node is not recognized	Reinstall Node.js or check PATH
npm is not recognized	Verify Node.js installation
Expo command not working	Check Node.js and npm
QR code not connecting	Check Wi-Fi connection
Emulator not starting	Check Android Studio configuration
Application not opening	Check terminal error messages
Port already in use	Close the conflicting process or use another port

Beginner debugging rule: Never ignore an error message. Read it carefully, identify the problem and then solve it.

20. Day 02 revision notes
Remember these important points:
Term	Remember
JavaScript	Programming language
React	UI library
React Native	Mobile development framework
Expo	React Native framework and development tools
Node.js	JavaScript runtime
npm	Package manager
VS Code	Code editor
Android Studio	Android development IDE
Android SDK	Android development tools
Emulator	Virtual mobile device
JDK	Java development toolkit
Git	Version control system

Most important concept: You don't need to learn all these technologies at once. We will study each one at the right stage.

21. Knowledge test – Day 02
Try answering these questions without looking at the lesson.
Your Day 02 quiz
0/8 answered

1. Which language is primarily used in React Native development?

Python

JavaScript

PHP

C




2. What is the purpose of Node.js?

Design images

Run JavaScript outside a browser

Create CSS

Edit videos




3. Which tool manages JavaScript packages?

npm

Photoshop

Android Studio

HTML




4. What is React?

An operating system

A database

A JavaScript UI library

A programming language




5. What is Expo Go used for?

Editing JavaScript

Testing compatible Expo apps on a device

Managing databases

Writing Java




6. What is an Android Emulator?

A real Android phone

A virtual Android device

A code editor

A package manager




7. Which tool will we use to write code?

VS Code

Google Maps

Excel

PowerPoint




8. Do you need a Mac to build native iOS apps locally?

No

Yes, with Xcode

Only Windows

Only Linux



Submit answers
22. Homework – Before Day 03
Complete the following tasks before moving forward.
Day 02 completion checklist
0/9 completed



[ ] Understand the JavaScript, React and React Native differences.
[ ] Install Node.js LTS.
[ ] Verify node -v and npm -v in PowerShell.
[ ] Install Visual Studio Code.
[ ] Install Expo Go on your Android phone.
[ ] Read the Expo introduction documentation.
[ ] Understand the purpose of Android Studio and Android SDK.
[ ] Complete the Day 02 knowledge test.
[ ] Write down any questions or installation errors.
Your progress is displayed here while this checklist remains in the conversation.

23. Your 3-hour study schedule
Time	Activity
45 minutes	Understand today's concepts
60 minutes	Install and configure tools
30 minutes	Practical exercises
25 minutes	Interview questions
20 minutes	Revision and quiz

24. What comes next?
Upcoming lesson
Day 03 – JavaScript Fundamentals for React Native








medium.com


We will start learning JavaScript from absolute zero.

Topics will include:
- Variables: var, let, const
- Data types
- Operators
- Conditional statements
- Functions
- Arrays and objects
- Practical coding exercises
- JavaScript interview questions