# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

Customer order food and make reservation:

- Click the table (Send the table Id, customer Id and restaurantId to the menu page)
- Enter the reservation date time and number of people
- Display all the available dishes
- Select the dish
- Directed to the cart page to show all dish that has been ordered and can add the description for each dish
- Click reserve (All data will be send to the backend for processing)

Pass to backend reservation data:

- customer_id (store in local storage)
- restaurant_id (store in local storage)
- table_id (store in local storage)
- reservation date time
- number of person

Pass to backend reservation dish data:

- all dish_id
- description

Task to be done:

- debug the toast success message
- return and show the message from backend
- redesign the reservation pop up

Display table data of each restaurant for customer:
Frontend:

- pass restaurant Id

Backend:

- return all of the restaurant which are restaurant id, table id, table number from table model
- return all of the restaurant reservation which are restaurant id, table id from reservation model

FB4141 : red color
ECE852 : yellow color

Display the reservation details and each dishes
Frontend:

- pass restaurant Id and table Id

Backend:

- use the restaurant Id and table Id to retrive the reservation in reservation detail and retrieve the customer name, restaurant name, reservation date time, number of person and table number

- use the reservation Id gained in reservation model to retrieve all the respective dish and return the dish name, size name and reservation description

Customer done eating and making payment:
Frontend:

- Click the done button
- Pop up displayed
- Click yes
- Send it the reservation_id to the backend

Backend:

- Use the reservation_id to remove or delete the respective records in reservation and reservation dish model
