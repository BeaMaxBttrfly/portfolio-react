<!-- Optional Project Header -->
<div align='center'>
    <img src='src\assets\imgs\portfolio-logo.png' alt='project_logo' height='100px'>
    <h3>Personal Portfolio</h3>
</div>

<!-- Table of Contents -->
<details open>
    <summary>Table of Contents</summary>
        <ol>
            <li>
            <a href='#about'>About Project</a>
            </li>
            <li>
            <a href='#getting-started'>Get Started</a>
            <ul>
                <li><a href='#requirements'>Requirements</a></li>
                <li><a href='#available-scripts'>Available Scripts</a></li>
            </ul>
            </li>
            <li>
            <a href='#styling'>Styling</a>
            </li>
        </ol>
</details>

<!-- About Project -->

## About

This project was created to replace an aging Angular version of my personal portfolio in React.

Description:
The project is using React as it's framework and is using Typescript as the language. Styling is created using CSS Modules and SCSS.

<!-- Getting Started -->

## Getting Started

Below contains the basic build steps needed to get this project running and various commands that you can use.

### Requirements

Build Steps (Dev):

1. `yarn`
2. `yarn start`

Build Steps (Production):

1. `yarn`
2. `yarn build`
3. Deploy to Netlify; the repository's `netlify.toml` configures the build, publish directory, and SSR function.

### Available Scripts

Commands;

- `yarn start`
  Starts the project
- `yarn build`
  Builds the project
- `yarn test`
  Runs the Vitest suite.

### Server-rendered deployment

The production build includes the Vite client assets and the server renderer used by the Netlify SSR function. Netlify reads `netlify.toml`, which sets `yarn build` as the build command, `build` as the publish directory, and `netlify/functions` as the functions directory. The function bundle includes the generated HTML template and server renderer.

The SSR function reads the public `blog_posts` and `case_studies` collections from `https://portfolio-pb.fly.dev`; those collections must remain publicly readable for server rendering and the sitemap. No PocketBase credentials are required.

Page metadata and sitemap URLs use `https://www.beemaxwell.co.uk` as the canonical origin. Update the application metadata configuration if the production domain changes.

## Styling

This project makes use of SASS and Mantine as the component library.

Documentation for Mantine can be found here:
[Mantine Documentation](https://mantine.dev/)
