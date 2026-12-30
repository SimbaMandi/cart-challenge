# Cart Challenge

This project is a small shop with a shopping cart. The goal of the challenge was to let separate components (the product list, the cart count and the cart list) share one Zustand store. You can add products to the cart, see the count and total, and clear the cart. For the bonus, the cart is saved in PostgreSQL, so it is still there after a page refresh.

## Features

- Four products. I Added a the fourth to practice
- One Zustand store shared by separate components
- Cart total and **Clear cart** button
- Saved cart, using an Express and Prisma API

## Built with

React, TypeScript, Vite, Zustand, Axios and Tailwind CSS.

## Running the project

The API must be running first: [cart-challenge-api](https://github.com/SimbaMandi/cart-challenge-api).

```bash
git clone https://github.com/SimbaMandi/cart-challenge.git
cd cart-challenge
npm install
```

Create a `.env` file in the main folder:

```text
VITE_API_URL="http://localhost:3000"
```

Then start the app and open `http://localhost:5173`:

```bash
npm run dev
```

## Why I added Tailwind CSS

Tailwind was not part of this challenge. I added it at the end because I wanted to keep practising what I had learnt in earlier lessons, and to make the app look nicer.

## Why I added pictures

Pictures were not part of this challenge. I added them at the end because I wanted to show the four products as cards with a better design, and to make the shop look nicer.

## Problems I had

| Problem | What I learnt |
|---|---|
| I added frontend files to the API folder by mistake | Check the folder name and terminal path before working |
| The build passed although `.env` was missing | A passing build does not prove the app is set up correctly |
| I opened a pull request but did not merge it, so files were missing from `main` | Merge, pull, then check the log before moving on |
| The **Add to Cart** buttons did nothing | The API has to be running for items to be saved |

## Limitations

- There is no login, so this is for local use only.
- Everyone using the same API shares one cart.
- Prices are sent from the browser. A real shop must look them up on the server.

## Credits

Product photos are from Pixabay.