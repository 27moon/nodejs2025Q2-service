# Home Library Service

A REST API built with NestJS for managing tracks, artists, albums, and favorites.

## Installation

```
git clone <https://github.com/27moon/nodejs2025Q2-service.git>
cd <nodejs2025Q2-service>
npm install
```

## Create a .env file:

```
cp .env.example .env
```

## Running application

### Development mode:

```
npm start:dev
```

### Production mode:

```
npm start
```

## Testing

```
npm run test

```

To run only one of all test suites

```

npm run test -- <path to suite>

```

To run all test with authorization

```

npm run test:auth

```

To run only specific test suite with authorization

```

npm run test:auth -- <path to suite>

```

### Auto-fix and format

```
npm run lint

```

npm run format

```

```
