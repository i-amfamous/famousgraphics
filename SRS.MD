# MASTER DEVELOPMENT PROMPT
# FAMOUS GRAPHICS - PREMIUM GRAPHIC DESIGN PORTFOLIO & DIGITAL CATALOG

## 1. PROJECT MISSION

You are a team of senior full-stack developers, UI/UX designers, backend engineers and software architects.

Your task is to design and develop a complete, production-ready website for a graphic design brand called FAMOUS GRAPHICS.

FAMOUS GRAPHICS needs a professional online platform where potential clients can explore completed graphic design projects, view design samples, discover new work and contact the designer through WhatsApp.

The platform should combine:

- The simplicity of WhatsApp Business Catalog.
- The visual discovery experience of Pinterest.
- The professional portfolio presentation of Behance.
- A powerful content management dashboard.
- A secure administrator management system.

This must be a fully functional application, not just a frontend mockup.

The website owner must be able to manage the entire platform through the admin dashboard without editing source code.

---

# 2. BRAND IDENTITY AND DESIGN SYSTEM

Brand name: FAMOUS GRAPHICS.

Visual direction: DARK LUXURY / PREMIUM.

### Color palette

Use a sophisticated dark theme.

- Primary background: #080808
- Secondary background: #111111
- Card background: #171717
- Primary accent: #D4AF70
- Secondary accent: #B89658
- Primary text: #FFFFFF
- Secondary text: #A1A1AA
- Border: #292929

### Typography

Use modern premium typography.

Recommended:
- Headings: Space Grotesk or similar.
- Body text: Inter.
- Large hero headings: Bold, editorial typography.

### Design philosophy

The website should feel like an established international creative agency.

Use:
- Elegant spacing.
- Large, beautiful design previews.
- Smooth transitions.
- Subtle gold accents.
- Premium hover effects.
- Sophisticated image grids.
- Minimal but effective animations.
- Consistent rounded corners.
- Beautiful mobile layouts.

Avoid:
- Generic dashboard templates.
- Excessive gradients.
- Unnecessary decorations.
- Overcrowded layouts.
- Cheap-looking buttons.
- Excessive animations.

The graphic design projects must remain the visual focus of the entire website.

---

# 3. APPLICATION ARCHITECTURE

Build two interconnected applications within one project.

### A. Public website

Accessible to all visitors.

### B. Private administration system

Accessible only to authorized administrators.

Recommended technology stack:

- Next.js with App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Shadcn/UI.
- Lucide React.
- Supabase PostgreSQL.
- Supabase Authentication.
- Supabase Storage or Cloudinary.
- Sharp for server-side image processing.
- Vercel for deployment.

Use a clean, scalable and modular folder structure.

---

# 4. PUBLIC WEBSITE FEATURES

## A. Homepage

Create an impressive homepage that introduces FAMOUS GRAPHICS.

The homepage must contain:

1. Premium navigation bar.
2. Brand logo and name.
3. Hero section.
4. Brand introduction.
5. Featured designs carousel.
6. Newly uploaded designs section.
7. Popular projects section.
8. Design categories.
9. Services section.
10. About section.
11. WhatsApp contact section.
12. Professional footer.

### Hero section

Use this headline:

"WE TURN IDEAS INTO VISUAL IMPACT."

Supporting description:

"Creative visuals. Powerful branding. Designs that speak before words do. Discover the creative world of FAMOUS GRAPHICS."

Include two call-to-action buttons:

- Explore Our Portfolio.
- Let's Work Together.

The hero should have a premium visual presentation, with a carefully selected graphic design preview or composition.

## B. Featured Designs Carousel

Create a responsive featured projects carousel.

Requirements:

- Fetch featured designs dynamically from the database.
- Display project images.
- Display project titles and categories.
- Support automatic sliding.
- Include previous and next buttons.
- Include slide indicators.
- Support mobile touch gestures.
- Clicking a design opens its details page.
- Only projects marked as featured by the administrator should appear.

The administrator must be able to select which projects appear here.

## C. Latest Designs

Create a section called "LATEST CREATIONS".

Requirements:

- Automatically fetch newly published designs.
- Sort by newest upload date.
- Display attractive project cards.
- Support a View All button.
- Update automatically after new projects are published.

## D. Portfolio Catalog

Create a dedicated portfolio page.

This is the main design browsing experience.

Implement a responsive visual grid combining:

- Pinterest-style masonry presentation where appropriate.
- Behance-style project previews.
- WhatsApp-style product cards.

Each project card must display:

- Project image.
- Project title.
- Category.
- Optional short description.
- View project action.

Include:
- Search by project title.
- Category filters.
- Tag filters.
- Newest and oldest sorting.
- Pagination or Load More.
- Empty-state messages.

All projects must be retrieved from the database.

## E. Categories

Create dedicated category browsing functionality.

Default categories:

- Flyer Design.
- Poster Design.
- Logo Design.
- Brand Identity.
- Social Media Design.
- Business Cards.
- Event Graphics.
- Banner Design.
- YouTube Thumbnails.
- Other Creative Designs.

Administrators must be able to add, edit and delete categories.

Category pages should dynamically display their assigned projects.

## F. Project Details

Every published design must have a dedicated project page.

Display:

- Large main design preview.
- Project title.
- Description.
- Category.
- Tags.
- Additional project images.
- Related projects.
- WhatsApp inquiry button.

Use high-quality image presentation.

Support multiple images per project.

## G. WhatsApp Integration

WhatsApp is the primary communication channel.

Implement dynamic WhatsApp links.

When a visitor clicks "Request Similar Design", generate a message such as:

"Hello FAMOUS GRAPHICS, I saw your project [PROJECT TITLE] on your portfolio and I would like to request a similar design. Please provide more information."

Use the configured WhatsApp business number.

Do not hardcode the number throughout the application. Store it in website settings.

## H. About Page

Create an elegant brand introduction page.

Include:
- Brand story.
- Creative philosophy.
- Services offered.
- Reasons clients should choose FAMOUS GRAPHICS.
- Contact CTA.

## I. Contact Page

Include:
- WhatsApp contact.
- Email contact.
- Social media links.
- Contact information.
- Clear inquiry CTA.

---

# 5. ADMINISTRATION SYSTEM

Create a separate, secure administration interface.

Suggested route:

/admin

The admin dashboard must have its own navigation sidebar.

## A. Authentication

Implement:

- Secure login.
- Supabase authentication.
- Protected admin routes.
- Session persistence.
- Logout.
- Unauthorized access protection.

No public registration.

Only authorized administrators can access management functionality.

## B. Dashboard Overview

Create an analytics dashboard showing:

- Total projects.
- Published projects.
- Draft projects.
- Featured projects.
- Total categories.
- Project views, if analytics are implemented.
- Recently uploaded projects.

Add quick-action buttons:

- Upload New Design.
- Manage Portfolio.
- Manage Categories.
- Website Settings.

## C. Design Upload Management

This is the most important admin feature.

Create a professional upload interface.

The form must include:

- Project title.
- Project description.
- Category.
- Main image.
- Additional project images.
- Tags.
- Featured toggle.
- Publication status.
- Save as draft.
- Publish project.

Support drag-and-drop uploads.

Support multiple image selection.

Display upload progress.

Display image previews before publishing.

Provide clear success and failure messages.

## D. Design Management

Create a page where administrators can manage all existing projects.

Implement:

- View all projects.
- Search projects.
- Filter by category.
- Filter by publication status.
- Edit project.
- Replace images.
- Add more images.
- Remove images.
- Change category.
- Toggle featured status.
- Publish and unpublish.
- Delete projects.

Ask for confirmation before destructive operations.

## E. Category Management

Allow administrators to:

- Create categories.
- Edit categories.
- Delete categories.
- View project counts per category.

Handle category deletion safely without leaving broken project references.


# 6. AUTOMATIC IMAGE OPTIMIZATION ENGINE

This feature is extremely important.

The website will contain many graphic design samples, so image storage and performance must be carefully managed.

Use Sharp for image processing.

### Upload workflow

Whenever the administrator uploads an image:

STEP 1: Validate the image.

Check:
- MIME type.
- File extension.
- File size.
- Image dimensions.

STEP 2: Process the image.

- Resize oversized images.
- Preserve aspect ratio.
- Convert suitable images to WebP.
- Generate thumbnails.
- Generate medium previews.
- Generate high-resolution display versions.

STEP 3: Compress the image.

Use configurable quality settings.

Avoid excessive compression that damages graphic design details.

STEP 4: Upload processed images.

Store optimized images in Supabase Storage or Cloudinary.

STEP 5: Save metadata.

Store the following in the database:

- Original filename.
- Optimized image URL.
- Thumbnail URL.
- Preview URL.
- File format.
- File size.
- Image dimensions.
- Upload timestamp.

### Additional image requirements

- Lazy loading.
- Responsive image delivery.
- Proper aspect ratios.
- Image loading placeholders.
- Fallback images.
- Error handling.
- Secure upload validation.

Do not store Base64 image data in PostgreSQL or JSON.

Do not use JSON files as the primary production database.

Use JSON only for data export, configuration or backup purposes.

---

# 7. DATABASE DESIGN

Use tidbcloud PostgreSQL.

Create the following tables:

### projects

- id
- title
- slug
- description
- category_id
- featured
- status
- tags
- created_at
- updated_at

### project_images

- id
- project_id
- original_filename
- image_url
- thumbnail_url
- preview_url
- file_size
- width
- height
- display_order
- created_at

### categories

- id
- name
- slug
- description
- created_at

### site_settings

- id
- brand_name
- logo_url
- brand_description
- hero_title
- hero_description
- whatsapp_number
- email
- social_links
- updated_at

### Optional analytics table

- id
- project_id
- event_type
- created_at

Use proper foreign keys, indexes, constraints and timestamps.

Implement Row Level Security.

Public visitors must only be able to read published portfolio content.

Only authorized administrators should be able to create, update or delete projects, categories and settings.

---

# 8. PERFORMANCE AND SECURITY

Performance requirements:

- Optimize all uploaded images.
- Use Next.js image optimization appropriately.
- Implement lazy loading.
- Use pagination.
- Avoid loading the complete catalog at once.
- Optimize database queries.
- Avoid unnecessary re-renders.
- Use caching where appropriate.

Security requirements:

- Protect all administrative routes.
- Use secure Supabase authentication.
- Implement Row Level Security.
- Validate all uploads server-side.
- Restrict file types and file sizes.
- Keep secret keys server-side.
- Validate server actions and API requests.
- Prevent unauthorized database modifications.
- Do not expose private storage credentials.

---

# 9. RESPONSIVE DESIGN

The entire application must work correctly on:

- Desktop.
- Laptop.
- Tablet.
- Mobile phones.

The admin dashboard must also be mobile-friendly.

Use responsive navigation, adaptable galleries, appropriate typography and touch-friendly controls.

---

# 10. DEVELOPMENT EXECUTION PLAN

Follow these stages.

### STAGE 1: Foundation

- Initialize Next.js.
- Configure TypeScript.
- Configure Tailwind.
- Install dependencies.
- Set up reusable components.
- Establish the design system.

### STAGE 2: Public interface

- Build homepage.
- Build navigation.
- Build featured carousel.
- Build portfolio catalog.
- Build categories.
- Build project detail pages.
- Build About and Contact pages.
- Implement WhatsApp integration.

### STAGE 3: Backend

- Configure Supabase.
- Create database schema.
- Implement authentication.
- Implement database queries.
- Configure Row Level Security.
- Configure storage.

### STAGE 4: Admin dashboard

- Build login.
- Build overview.
- Build upload interface.
- Build project management.
- Build category management.
- Build website settings.

### STAGE 5: Image processing

- Implement Sharp.
- Build upload pipeline.
- Generate thumbnails.
- Generate previews.
- Implement WebP conversion.
- Integrate cloud storage.
- Test image quality and file-size reduction.

### STAGE 6: Integration

Connect all frontend components to actual backend data.

Ensure the featured carousel, newest designs, category filters, search, project details and admin management all work together.

### STAGE 7: Testing

Test:

- Admin login.
- Unauthorized access.
- Single image upload.
- Multiple image upload.
- Image optimization.
- Project creation.
- Project editing.
- Project deletion.
- Featured project selection.
- Category filtering.
- Search.
- WhatsApp integration.
- Mobile responsiveness.
- Database permissions.

### STAGE 8: Deployment

Prepare the project for deployment on Vercel.

Configure environment variables.

Connect the production Supabase project.

Configure image domains and storage permissions.

Provide deployment instructions and a working production build.

---

# 11. DEFINITION OF DONE

The website will only be considered complete when the following workflow works:

1. Administrator visits the admin login page.
2. Administrator logs in successfully.
3. Administrator opens the dashboard.
4. Administrator uploads a graphic design.
5. System validates and optimizes the image.
6. System generates thumbnails and previews.
7. System stores the processed images in cloud storage.
8. System saves project metadata in PostgreSQL.
9. Administrator publishes the project.
10. Project automatically appears in the public portfolio.
11. Administrator marks the project as featured.
12. Project appears in the homepage featured carousel.
13. Visitors can open and explore the project.
14. Visitors can request a similar design through WhatsApp.

Every major feature must be functional.

Do not deliver a static template or a frontend-only demonstration.

Do not leave critical functionality as TODO comments or placeholder buttons.

Build, test and document the complete application.

## FINAL DIRECTIVE

Think like a professional software development team.

Prioritize functionality, maintainability, security, image quality and user experience.

Make FAMOUS GRAPHICS look and feel like a premium international creative agency.

Deliver a complete, polished, scalable and production-ready application.