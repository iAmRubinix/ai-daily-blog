# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a Hugo static site generator project using a custom theme called "test". The site structure follows standard Hugo conventions with content organized in sections and a custom theme providing layouts and styling.

## Commands

### Development
```bash
hugo server            # Start development server with live reload
hugo server -D         # Include draft content in development
hugo server --bind 0.0.0.0  # Bind to all interfaces for network access
```

### Building
```bash
hugo                   # Build the site to ./public/
hugo -D                # Build including draft content
hugo --minify          # Build with minified output
```

### Content Management
```bash
hugo new content/posts/my-post.md    # Create new post
hugo new content/section/page.md     # Create new page in section
```

## Architecture

### Site Configuration
- **Root config**: `hugo.toml` - Basic site settings (title, baseURL, theme)
- **Theme config**: `themes/test/hugo.toml` - Theme-specific configuration including navigation menu structure

### Theme Structure
The custom "test" theme is located in `themes/test/` and includes:

- **Layouts**: Standard Hugo layout hierarchy in `themes/test/layouts/`
  - `baseof.html` - Base template with header/main/footer structure
  - `home.html` - Homepage layout
  - `page.html` - Single page layout
  - `section.html` - Section listing layout
  - `_partials/` - Reusable template components (header, footer, head, menu, etc.)

- **Assets**: CSS and JS files in `themes/test/assets/`
  - `css/main.css` - Main stylesheet
  - `js/main.js` - JavaScript functionality

### Content Organization
- **Main content**: `content/` directory for site pages and sections
- **Theme content**: `themes/test/content/` contains example posts and content structure
- **Archetypes**: Template files for new content in both root and theme directories

### Hugo Version Requirements
- Minimum Hugo version: 0.146.0 (as specified in theme config)
- Currently using: 0.149.1+extended

### Navigation
Navigation menu is configured in the theme's hugo.toml with three main sections:
- Home (/)
- Posts (/posts)
- Tags (/tags)