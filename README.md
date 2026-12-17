 # Feasto

# Why React.js is fast
- because it can do faster DOM manipulations
- because it can do efficient DOM manipulations
- because of Virtual DOM
- because of Reconciliation Algorithm

# NPM != Node Package Manager but anything else
- helps to create package.json which acts as a configuration for NPM.
- NPM manages the packages/dependencies.
- Most important package in a project in most of the cases is a bundler.
- A bundler helps to bundle up the file, minify it so that the project can be deployed into production.
- create-react-app uses webpack & babel to bundle up the project.

# Parcel
- To install Parcel bundler := npm install -D parcel
- Dev Build
- Local Server
- HMR = Hot Module Replacement := If we change anything in our code files it automatically reflects the change in UI by using File Watching Algorithm
- File Watching Algorithm - written in c++
- Caching - Faster Builds saving in Parcel cache
- Image Optimization
- Minification of File
- Bundling of File
- Compressing of files
- Consistent Hashing
- Code Splitting
- Differential Bundling - supports older browser
- Diagnostics
- Error Handling
- HTTPs
- Tree Shaking - Remove unused code

# BroswerList : https://browserslist.dev/?q=bGFzdCAyIHZlcnNpb25z

# Babel : babeljs.io
- Babel is a javascript compiler or transpiler
- it takes jsx and converts it into react code or javascript compiler readable.
- JSX code is converted to react element the react element gets rendered to HTML element.

# two types of Export/Import
- export default component
    import component from "path"
- named Export/import 
    import {component} from "path"
    - used for exporting multiple entities
    - import {component} from path

# React Elements
- These are quite equivalent to DOM elements.
- React.createElements() creates an object & when we render this on DOM it becomes a HTML element.
- ReactDOM.createRoot() will create a root element and .render() will render that element.

# React Components
- There are two types of components in React
    - Class Based Components
    - Functional Components

# React Functional Components
- Functional components are normal js functions which returns some JSX.

# JSX (javascript syntax)
- JSX is HTML or XML like syntax
- JSX is not a part of react
- JSX makes work easy

# Config Driven UI
- all the UI is driven by a config
- the data displayed in different places can be different, based on state or country

# React Hooks
(Normal JS utility Functions)
- useState() - super-powerfull state variables in react
- useEffect() - gets called once all components gets rendered.

# Reconciliation Algorithm ( React Fiber )
- React finds out the difference between the current and new virtual DOM and updated the new Ui with the new interface.
- Its major feature is incremental rendering: the ability to split rendering work into chunks and spread it out into multiple chunks.


# Virtual DOM
- virtual DOM is not an actual DOM, its a representation of actual DOM.

# Diff Algorithm
- Diff Algorithm finds out the difference between the two virtual DOM.


# Array De-structuring
- const arr = useState(resList);
- const [listOfRestaurants,setListOfRestaurants] = arr;
- const listOfRestaurant = arr[0];
- const setListOfRestaurants = arr[1];


# React process
- loads data --> Render --> API --> Render


# CORS Policy
- our browser blocks the call from one origin to another origin.
-  We can use Allow CORS chrome extension in order to bypass the CORS.
- In case if we dont want to use chrome extension we can prepend "https://corsproxy.io/?" to  api url.
- the above link has certain limits like 40 call per minute if it exceeds it may show errors.

# Conditional Rendering.
- Rendering based on a condition is known as conditional Rendering.
- can be usefull for Shimmer Ui Conditions

# Shimmer UI 
- A shimmer Ui resembles the page actual UI, so users will understand how quickly the web or mobile app will load even before the content gas shown up.

# Important Notes
- Whenever state variable updates, react triggers a reconciliation cycle ( re-renders the component)



/** 
 * Header
 * - Logo
 * - Nav Items
 * Body
 * - Search
 * - Restaurant Container
 *      - Restaurant Cards
 *           - img
 *           - Name of restaurant, star rating, cuisine, delivery time
 * Footer
 * - Copyrights
 * - Links
 * - Address
 * - Contact
*/