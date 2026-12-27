# Pokémon Deck Builder

A React Native app for browsing Pokémon and building a deck, using data from [PokéAPI](https://pokeapi.co/).

> **Status: early development.** The project setup is in place. The catalog and deck screens are not finished yet.

## Planned features

- Browse a catalog of Pokémon
- Add Pokémon to a deck and remove them
- View the current deck on its own screen

## Tech stack

React Native 0.73, TypeScript, Redux Toolkit, React Navigation, Axios and Jest.

## Getting started

You need Node.js 18 or later and a working [React Native environment](https://reactnative.dev/docs/environment-setup).

```sh
npm install
npm start
```

Then, in a second terminal, run the app on Android:

```sh
npm run android
```

For iOS, install the native dependencies first:

```sh
bundle install
cd ios && bundle exec pod install && cd ..
npm run ios
```

## Project structure

| Path | Purpose |
|---|---|
| `App.tsx` | App entry screen |
| `src/components/` | Catalog and deck components |
| `src/redux/` | Deck state |
| `src/api/` | PokéAPI requests |

This is an unofficial project and is not affiliated with Nintendo, Game Freak or The Pokémon Company.
