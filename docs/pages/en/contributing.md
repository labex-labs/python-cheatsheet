---
title: 'Contributing - Python Cheat Sheet'
description: The following is a set of guidelines for contributing to the Python cheatsheet. These are mostly guidelines, not rules. Use your best judgment, and feel free to propose changes to this document.
date: June 09, 2018
updated: August 03, 2025
---

# Contributing

First off, thank you for considering contributing to the Python Cheat Sheet! It's people like you that make this project a great resource for the Python community.

Following these guidelines helps to communicate that you respect the time of the developers managing and developing this open source project. In return, they should reciprocate that respect in addressing your issue, assessing changes, and helping you finalize your pull requests.

The following is a set of guidelines for contributing. These are mostly guidelines, not rules. Use your best judgment, and please don't hesitate to propose changes to [this document](https://github.com/labex-labs/python-cheatsheet/blob/master/docs/pages/en/contributing.md).

## Code of Conduct

This project and everyone who participates in it is governed by the [Contributor Covenant Code of Conduct](https://github.com/labex-labs/python-cheatsheet/blob/master/CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to services@github.com.

## How Can I Contribute?

There are many ways to contribute, from writing code and documentation to submitting bug reports and feature requests.

- **Reporting Bugs:** If you find a bug, please open an [Issue](https://github.com/labex-labs/python-cheatsheet/issues) and provide as much information as possible.
- **Suggesting Enhancements:** Have an idea for a new feature or an improvement to an existing one? Open an [Issue](https://github.com/labex-labs/python-cheatsheet/issues) to discuss it.
- **Writing Content:** You can add new cheatsheet pages, blog posts, or improve existing content.
- **Pull Requests:** If you're ready to contribute code or content, we welcome your [Pull Requests](https://github.com/labex-labs/python-cheatsheet/pulls).

## Getting Started: Setting Up the Project Locally

Ready to start contributing? Here’s how to set up the project on your local machine.

1.  **Fork the Repository**

    Start by [forking the repository](https://github.com/labex-labs/python-cheatsheet/fork) to your own GitHub account.

2.  **Clone Your Fork**

    Clone your forked repository to your local machine:

    ```bash
    git clone https://github.com/YOUR_USERNAME/python-cheatsheet.git
    cd python-cheatsheet
    ```

3.  **Install pnpm**

    This project uses [pnpm](https://pnpm.io/installation) as its package manager. If you don't have it, install it:

    On Linux/macOS:

    ```bash
    curl -fsSL https://get.pnpm.io/install.sh | sh -
    ```

    On Windows (PowerShell):

    ```bash
    iwr https://get.pnpm.io/install.ps1 -useb | iex
    ```

4.  **Install Dependencies**

    Install the project dependencies using pnpm:

    ```bash
    pnpm install
    ```

5.  **Create a New Branch**

    Create a descriptive branch for your changes:

    ```bash
    git checkout -b your-branch-name
    ```

    For example: `git checkout -b feat/add-asyncio-cheatsheet` or `git checkout -b fix/typo-in-basics`.

6.  **Run the Development Server**

    Start the local development server to see your changes live:

    ```bash
    pnpm dev
    ```

    The site will be available at `http://localhost:4321/pythoncheatsheet/`.

## Making and Submitting Changes

### Content Contribution Guide

#### Adding a New Cheat Sheet Page

Create a Markdown document in `docs/cheatsheet/en/` with a concise title, description and one H1. Follow the [content guide](https://github.com/labex-labs/python-cheatsheet/blob/master/docs/I18N.md) for translations, examples, quizzes and navigation.

#### Adding a New Module Documentation

Place a module in `docs/modules/en/` with the filename `name-module.md`. Use Python examples, separate output fences and a link to the official Python documentation.

#### Adding a New Blog Post

Start in `docs/blog/en/`. Include a publication date, tags and a cover image from `public/blog/` in the frontmatter. Add the same filename in each language.

### Running Linters and Type Checking

Before submitting your changes, make sure your code adheres to the project's style and passes all checks:

```bash
pnpm lint
pnpm typecheck
```

### Submitting Your Changes

1.  **Commit Your Changes**

    Add and commit your changes with a clear and descriptive message:

    ```bash
    git add .
    git commit -m "feat: Add cheatsheet for XYZ"
    ```

2.  **Push to Your Fork**

    Push your branch to your fork on GitHub:

    ```bash
    git push origin your-branch-name
    ```

3.  **Open a Pull Request**

    Go to the original repository and open a [new pull request](https://github.com/labex-labs/python-cheatsheet/pulls). Provide a clear title and description of your changes.

Thank you for your contribution!
