# React Opinionated Setup Project

An opinionated React project setup showcasing my preferred way of building scalable, maintainable front‑end applications. This repository demonstrates how I combine React, Redux, Redux-Saga, and Reselect within a clean, predictable architecture.

I also incorporated Ant Design, VictoryCharts, and AG Grid to handle rich interfaces and large datasets. These choices are not required, and you can replace them with any component libraries that suit your own workflow.

#### Architecture & Philosophy

Built around Domain‑Driven Design, the project is structured so every domain owns its logic, state, and UI. Each piece is intentionally:

  - Loosely coupled — domains don’t depend on each other’s internals

  - Single‑responsibility — every file, function, and module has one clear purpose

  - Simple to navigate — predictable folder layout, consistent naming, and clear boundaries

  - Easy to extend — add new features without touching unrelated code

#### What this setup demonstrates

- A clean React UI layer organized by domain

- Redux state slices aligned with domain boundaries

- Redux‑Saga for side effects, isolated per domain

- Reselect selectors for memoized, testable data derivation

- A modular architecture that scales without becoming tangled

#### Backend

The backend is a lightweight service built with Python, Flask, SQLAlchemy, and SQLite. Its purpose is to provide simple, predictable data endpoints for the frontend to consume. While fully functional, this backend is intentionally minimal because the primary goal of this project is to highlight the frontend architecture, not backend complexity.

### Scenario

Dunder Mifflin operates as a software provider with offerings available through the AWS Marketplace. The company currently maintains two listings: an Amazon Machine Image titled “Dunder Mifflin Amazon Machine Image” and a SaaS product called “Dunder Mifflin for GovCloud.” You are contributing to the development of an internal dashboard that will allow staff to monitor sales activity, oversee product listings, and handle related operational tasks.

### Business Requirements

- Dashboard view
  - A complete list of all available products
  - A calculation showing total revenue generated across every order
  - A visualization of monthly revenue trends for the past year
- Product details view
  - Detailed information about the selected product
  - A display of all orders associated with that product
  - A summary of total revenue earned from those orders
- Testing enhancements
  - Tests that validate the core features of the application
- Performance improvements
  - Optimization work to ensure the application handles large datasets of products and orders efficiently

## General Notes

### Run the API (Python 3.14.3)

```
cd api
```

Optionally create a virtual environment to keep your python packages isolated.

```
python -V
>> Python 3.14.3
python -m virtualenv venv
source venv/bin/activate
```

Install dependencies in requirements.txt.

```
pip install -r requirements.txt
```

Start the server.

```
python server.py
```

In a separate terminal use the canary test to make sure your server is running:

```
curl localhost:5001/canary
```

The response should say:

```
Welcome to the React Opinionated Setup Project API!
```

### Run the Client

```
cd app
yarn --version
>> 1.22.22
yarn install
yarn start
```

To test that the client is running open a browser and navigate to localhost:3000.

### Loading Seed Data into SQLite

To load the seed data into your database start a python shell and import util. Util has a function called build_or_refresh_db you can call to load all of the seed data into a SQLite db called `dmdb`.

```
cd api
source venv/bin/activate
python
>>> import util
>>> util.build_or_refresh_db()
data refreshed!
>>>
```