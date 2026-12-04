<?php
/**
 * APPZIO Database Connection
 * Supports MySQL (Default for Hostinger) with automatic SQLite fallback for local development.
 */

class Database {
    private static ?PDO $instance = null;

    public static function getConnection(): PDO {
        if (self::$instance !== null) {
            return self::$instance;
        }

        // Load .env if present in root or api directory
        foreach ([dirname(__DIR__, 2) . '/.env', dirname(__DIR__) . '/.env'] as $envFile) {
            if (file_exists($envFile)) {
                $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
                foreach ($lines as $line) {
                    if (str_starts_with(trim($line), '#') || !str_contains($line, '=')) continue;
                    [$k, $v] = explode('=', $line, 2);
                    $key = trim($k);
                    $val = trim($v, " \t\n\r\0\x0B\"'");
                    $_ENV[$key] = $val;
                    putenv("{$key}={$val}");
                }
            }
        }

        // Hostinger / Environment Config
        $dbHost = getenv('DB_HOST') ?: '127.0.0.1';
        $dbName = getenv('DB_NAME') ?: 'appzio_db';
        $dbUser = getenv('DB_USER') ?: 'root';
        $dbPass = getenv('DB_PASS') ?: '';
        $dbPort = getenv('DB_PORT') ?: '3306';
        $forceSqlite = getenv('USE_SQLITE') === 'true';

        if (!$forceSqlite) {
            try {
                $dsn = "mysql:host={$dbHost};port={$dbPort};dbname={$dbName};charset=utf8mb4";
                $pdo = @new PDO($dsn, $dbUser, $dbPass, [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES => false,
                ]);
                self::$instance = $pdo;
                self::ensureSchema($pdo, 'mysql');
                return self::$instance;
            } catch (Throwable $e) {
                // If MySQL fails (e.g. local environment without running MySQL daemon), fall back to SQLite
            }
        }

        // Fallback to SQLite (creates api/database.sqlite automatically)
        $sqlitePath = dirname(__DIR__) . '/database.sqlite';
        try {
            $pdo = new PDO("sqlite:" . $sqlitePath, null, null, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]);
            self::$instance = $pdo;
            self::ensureSchema($pdo, 'sqlite');
            return self::$instance;
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database connection failed: ' . $e->getMessage()
            ]);
            exit;
        }
    }

    private static function ensureSchema(PDO $pdo, string $driver): void {
        // Create tables if not exist
        $idType = ($driver === 'sqlite') ? 'INTEGER PRIMARY KEY AUTOINCREMENT' : 'INT AUTO_INCREMENT PRIMARY KEY';
        $textType = 'TEXT';
        $timeType = ($driver === 'sqlite') ? 'DATETIME DEFAULT CURRENT_TIMESTAMP' : 'DATETIME DEFAULT CURRENT_TIMESTAMP';

        // 1. Users table (Admin)
        $pdo->exec("CREATE TABLE IF NOT EXISTS users (
            id {$idType},
            name VARCHAR(150) NOT NULL,
            email VARCHAR(191) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(50) DEFAULT 'admin',
            created_at {$timeType},
            updated_at {$timeType}
        )");

        // 2. Settings table
        $pdo->exec("CREATE TABLE IF NOT EXISTS settings (
            setting_key VARCHAR(100) PRIMARY KEY,
            setting_value {$textType},
            updated_at {$timeType}
        )");

        // 3. Projects table
        $pdo->exec("CREATE TABLE IF NOT EXISTS projects (
            id {$idType},
            title VARCHAR(255) NOT NULL,
            slug VARCHAR(255) NOT NULL UNIQUE,
            category VARCHAR(100) NOT NULL,
            client VARCHAR(150),
            tagline VARCHAR(255),
            short_description {$textType},
            overview {$textType},
            objectives {$textType},
            challenges {$textType},
            solutions {$textType},
            key_features {$textType},
            technologies {$textType},
            thumbnail VARCHAR(255),
            cover_image VARCHAR(255),
            gallery_images {$textType},
            live_url VARCHAR(255),
            play_store_url VARCHAR(255),
            app_store_url VARCHAR(255),
            is_featured BOOLEAN DEFAULT 0,
            is_published BOOLEAN DEFAULT 1,
            display_order INT DEFAULT 0,
            created_at {$timeType},
            updated_at {$timeType}
        )");

        // 4. Services table
        $pdo->exec("CREATE TABLE IF NOT EXISTS services (
            id {$idType},
            title VARCHAR(255) NOT NULL,
            slug VARCHAR(255) NOT NULL UNIQUE,
            short_description {$textType},
            full_description {$textType},
            icon_name VARCHAR(100) DEFAULT 'Code',
            features {$textType},
            technologies {$textType},
            is_active BOOLEAN DEFAULT 1,
            display_order INT DEFAULT 0,
            created_at {$timeType}
        )");

        // 5. Testimonials table
        $pdo->exec("CREATE TABLE IF NOT EXISTS testimonials (
            id {$idType},
            client_name VARCHAR(150) NOT NULL,
            client_title VARCHAR(150),
            company VARCHAR(150),
            review {$textType} NOT NULL,
            rating INT DEFAULT 5,
            avatar_url VARCHAR(255),
            is_published BOOLEAN DEFAULT 1,
            display_order INT DEFAULT 0,
            created_at {$timeType}
        )");

        // 6. Blog posts table
        $pdo->exec("CREATE TABLE IF NOT EXISTS blogs (
            id {$idType},
            title VARCHAR(255) NOT NULL,
            slug VARCHAR(255) NOT NULL UNIQUE,
            excerpt {$textType},
            content {$textType} NOT NULL,
            category VARCHAR(100) DEFAULT 'Technology',
            author VARCHAR(100) DEFAULT 'APPZIO Team',
            read_time VARCHAR(50) DEFAULT '5 min read',
            cover_image VARCHAR(255),
            tags VARCHAR(255),
            seo_title VARCHAR(255),
            seo_description {$textType},
            is_published BOOLEAN DEFAULT 1,
            created_at {$timeType},
            updated_at {$timeType}
        )");

        // 7. Enquiries table
        $pdo->exec("CREATE TABLE IF NOT EXISTS enquiries (
            id {$idType},
            full_name VARCHAR(150) NOT NULL,
            email VARCHAR(191) NOT NULL,
            phone VARCHAR(50),
            company_name VARCHAR(150),
            service_required VARCHAR(100),
            estimated_budget VARCHAR(100),
            project_timeline VARCHAR(100),
            project_description {$textType} NOT NULL,
            attachment_url VARCHAR(255),
            status VARCHAR(50) DEFAULT 'New',
            internal_notes {$textType},
            ip_address VARCHAR(50),
            created_at {$timeType}
        )");

        // 8. FAQs table
        $pdo->exec("CREATE TABLE IF NOT EXISTS faqs (
            id {$idType},
            question VARCHAR(255) NOT NULL,
            answer {$textType} NOT NULL,
            category VARCHAR(100) DEFAULT 'General',
            display_order INT DEFAULT 0,
            is_active BOOLEAN DEFAULT 1
        )");

        // Check if admin user exists, if not seed initial admin and data
        self::seedDefaultData($pdo);
    }

    private static function seedDefaultData(PDO $pdo): void {
        // Admin user seed
        $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM users WHERE email = ?");
        $stmt->execute(['admin@appzio.com']);
        $userCount = (int)($stmt->fetch()['count'] ?? 0);

        if ($userCount === 0) {
            $hashedPassword = password_hash('Appzio@2026!', PASSWORD_BCRYPT);
            $stmt = $pdo->prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)");
            $stmt->execute(['APPZIO Administrator', 'admin@appzio.com', $hashedPassword, 'admin']);
        }

        // Settings seed
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM settings");
        $settingsCount = (int)($stmt->fetch()['count'] ?? 0);

        if ($settingsCount === 0) {
            $defaultSettings = [
                'company_name' => 'APPZIO',
                'tagline' => 'Transforming Ideas Into Digital Experiences.',
                'tagline_alt' => 'Building Powerful Digital Experiences.',
                'meta_description' => 'APPZIO is a premium digital agency & software development company building websites, mobile applications, and custom digital software for global clients.',
                'contact_email' => 'appzio@gmail.com',
                'contact_phone' => '+91 9526026636',
                'contact_whatsapp' => '+91 9526026636',
                'address' => 'Kerala, India',
                'social_linkedin' => 'https://linkedin.com/company/appzio',
                'social_github' => 'https://github.com/appzio',
                'social_instagram' => 'https://instagram.com/appziodigital',
                'copyright_text' => '© ' . date('Y') . ' APPZIO. All Rights Reserved. Crafted for digital excellence.',
                'hero_label' => 'DIGITAL SOLUTIONS • CREATIVE DEVELOPMENT • TECHNOLOGY',
                'hero_heading' => 'Building Digital Experiences That Move Businesses Forward.',
                'hero_subheading' => 'We design and develop powerful websites, mobile applications, and desktop software that help businesses transform ideas into impactful digital products.',
                'about_heading' => 'Technology Meets Creativity.',
                'about_description' => 'APPZIO is a digital development brand focused on creating innovative, scalable, and user-friendly digital solutions. We combine technical expertise with thoughtful design to turn business ideas into practical digital products.',
                'cta_heading' => 'Have an Idea? Let’s Build Something Great.',
                'cta_description' => 'Whether you need a website, mobile application, or custom software, let’s turn your vision into a powerful digital solution.'
            ];

            $insertStmt = $pdo->prepare("INSERT INTO settings (setting_key, setting_value) VALUES (?, ?)");
            foreach ($defaultSettings as $key => $val) {
                $insertStmt->execute([$key, $val]);
            }
        }

        // Services seed
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM services");
        if ((int)($stmt->fetch()['count'] ?? 0) === 0) {
            $services = [
                [
                    'title' => 'Website Development',
                    'slug' => 'website-development',
                    'short_description' => 'Modern, responsive, SEO-friendly websites tailored to your business goals and built with cutting-edge web technologies.',
                    'full_description' => 'We create high-converting, lightning-fast digital storefronts, corporate portals, and SaaS web applications designed with modern architecture and seamless UX.',
                    'icon_name' => 'Globe',
                    'features' => json_encode(['Custom Next.js & React Architectures', 'Ultra-fast Core Web Vitals Optimization', 'Enterprise Headless CMS Integration', 'Full Mobile & Tablet Responsiveness']),
                    'technologies' => json_encode(['React', 'TypeScript', 'Tailwind CSS', 'PHP', 'Node.js', 'Next.js']),
                    'display_order' => 1
                ],
                [
                    'title' => 'Mobile Application Development',
                    'slug' => 'mobile-application-development',
                    'short_description' => 'Powerful native and cross-platform Android and iOS applications built with Flutter and Kotlin for maximum engagement.',
                    'full_description' => 'From initial concept and user journey mapping to App Store and Google Play publishing, we build resilient mobile apps with butter-smooth animations and offline capabilities.',
                    'icon_name' => 'Smartphone',
                    'features' => json_encode(['Cross-Platform Flutter & Native Kotlin', 'Secure Authentication & Biometrics', 'Real-time WebSocket & Push Notifications', 'Offline-First Local Storage']),
                    'technologies' => json_encode(['Flutter', 'Dart', 'Kotlin', 'Java', 'Firebase', 'REST APIs']),
                    'display_order' => 2
                ],
                [
                    'title' => 'Desktop Application Development',
                    'slug' => 'desktop-application-development',
                    'short_description' => 'Reliable cross-platform desktop software and business management applications tailored for heavy workflows.',
                    'full_description' => 'Engineered for high performance, hardware connectivity, and robust offline stability across macOS, Windows, and Linux environments.',
                    'icon_name' => 'Monitor',
                    'features' => json_encode(['Cross-platform macOS, Windows & Linux', 'Local hardware & peripheral integration', 'High-throughput data processing', 'Automated background updater']),
                    'technologies' => json_encode(['Flutter Desktop', 'Electron', 'Node.js', 'SQLite', 'C++']),
                    'display_order' => 3
                ],
                [
                    'title' => 'Custom Software Development',
                    'slug' => 'custom-software-development',
                    'short_description' => 'Tailored digital solutions, enterprise dashboards, CRM systems, and automated workflows designed around your business.',
                    'full_description' => 'We solve bespoke operational bottlenecks by engineering tailored digital products with modular architecture, strict data security, and scalable infrastructure.',
                    'icon_name' => 'Cpu',
                    'features' => json_encode(['Scalable Microservices Architecture', 'Custom ERP & CRM Portals', 'Automated Business Workflows', 'Role-based Access Control (RBAC)']),
                    'technologies' => json_encode(['PHP', 'Node.js', 'MySQL', 'PostgreSQL', 'Docker', 'Redis']),
                    'display_order' => 4
                ],
                [
                    'title' => 'UI/UX Design',
                    'slug' => 'ui-ux-design',
                    'short_description' => 'Beautiful, intuitive, user-focused digital experiences that captivate users and elevate brand perception.',
                    'full_description' => 'We craft high-fidelity Figma prototypes, interactive design systems, and user-centric wireframes that balance aesthetics with frictionless usability.',
                    'icon_name' => 'Layout',
                    'features' => json_encode(['Comprehensive Figma Design Systems', 'Interactive Prototypes & Wireframing', 'User Journey & Empathy Mapping', 'Design-to-Code Precision Handoff']),
                    'technologies' => json_encode(['Figma', 'Adobe XD', 'Protopie', 'Design Systems']),
                    'display_order' => 5
                ],
                [
                    'title' => 'Maintenance & Support',
                    'slug' => 'maintenance-and-support',
                    'short_description' => 'Continuous improvements, performance optimization, security auditing, bug fixing, and SLA-backed technical support.',
                    'full_description' => 'Ensure your digital platforms operate with 99.9% uptime, zero security vulnerabilities, and uninterrupted performance with our dedicated engineering care.',
                    'icon_name' => 'ShieldCheck',
                    'features' => json_encode(['24/7 Server & API Health Monitoring', 'Security Patches & Vulnerability Audits', 'Database Optimization & Backups', 'Version Upgrades & Speed Enhancements']),
                    'technologies' => json_encode(['CI/CD', 'Git', 'Linux Server', 'Monitoring Tools']),
                    'display_order' => 6
                ]
            ];

            $insertStmt = $pdo->prepare("INSERT INTO services (title, slug, short_description, full_description, icon_name, features, technologies, display_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
            foreach ($services as $srv) {
                $insertStmt->execute([
                    $srv['title'], $srv['slug'], $srv['short_description'], $srv['full_description'],
                    $srv['icon_name'], $srv['features'], $srv['technologies'], $srv['display_order']
                ]);
            }
        }

        // Projects seed
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM projects");
        if ((int)($stmt->fetch()['count'] ?? 0) === 0) {
            $projects = [
                [
                    'title' => 'TEPHRA Electro Mechanical Contracting',
                    'slug' => 'tephra-ae',
                    'category' => 'Corporate Website Development',
                    'client' => 'TEPHRA Electro Mechanical Contracting L.L.C (Dubai, UAE)',
                    'tagline' => 'High-precision corporate website presenting UAE MEP contracting capabilities.',
                    'short_description' => 'A professional corporate website presenting engineering services, company information and business capabilities.',
                    'overview' => 'Tephra Electro Mechanical Contracting L.L.C is an established UAE MEP contracting powerhouse executing commercial, industrial, and residential mechanical, electrical, and plumbing engineering projects across Dubai and the Emirates. Appzio developed a modern, Swiss-inspired digital corporate presence reflecting engineering discipline, technical capability, and corporate trust.',
                    'objectives' => 'Build an authoritative digital corporate presence for UAE commercial tenders; provide clear access to electromechanical contracting services and company credentials; optimize for UAE engineering and facility management searches.',
                    'challenges' => 'Structuring complex multi-discipline MEP technical capabilities into an accessible layout; maintaining sub-second loading speeds on mobile devices; establishing an elevated corporate visual tone.',
                    'solutions' => 'Developed a custom lightweight architecture with Swiss Neo-Grotesque typography, semantic JSON-LD structured data for UAE local business SEO, structured service matrices, and rapid WhatsApp procurement routing.',
                    'key_features' => '["High-Performance Engineering Service Matrix (Mechanical, Electrical, Plumbing, Lighting)", "UAE Corporate Schema & Local SEO Structured Data for Dubai Contracting", "Swiss Neo-Grotesque Minimalist Typography & Clean Spacing", "Direct WhatsApp Procurement & Project Consultation Triggers", "Interactive Office Geo-Location & Contact Clearing"]',
                    'technologies' => '["HTML5", "Tailwind CSS", "JavaScript", "Corporate SEO", "Responsive UI"]',
                    'thumbnail' => '/assets/projects/tephra-preview.png',
                    'cover_image' => '/assets/projects/tephra-full.png',
                    'gallery_images' => '["/assets/projects/tephra-preview.png", "/assets/projects/tephra-full.png"]',
                    'live_url' => 'https://tephra.ae/',
                    'play_store_url' => null,
                    'app_store_url' => null,
                    'is_featured' => 1,
                    'is_published' => 1,
                    'display_order' => 1
                ],
                [
                    'title' => 'Ghaf Books & Media',
                    'slug' => 'ghaf-books-media',
                    'category' => 'E-commerce Website Development',
                    'client' => 'Ghaf Books & Media LLP',
                    'tagline' => 'Premier online bookstore & literary publication house with dynamic digital catalog.',
                    'short_description' => 'An online bookstore and publishing platform designed to present books and provide customers with a professional digital shopping experience.',
                    'overview' => 'Ghaf Books & Media is a distinctive publication house focused on literary fiction, South Asian classics, Malayalam literature, and Arab-Indian Ocean cultural history. Appzio engineered an editorial e-commerce platform blending rich typography with instantaneous search, catalog filters, and streamlined purchasing.',
                    'objectives' => 'Deliver an inviting literary browsing experience that honors the written word; enable customers to purchase both physical hardcovers/paperbacks and instant digital eBooks; integrate secure payment processing.',
                    'challenges' => 'Balancing detailed cover artwork and multi-language book metadata with fast load times; providing comfortable light and dark reading themes; ensuring a frictionless mobile shopping cart.',
                    'solutions' => 'Engineered a modern Next.js commerce frontend with dynamic category filters, optimized image delivery, dual light/editorial dark reading modes, and express checkout flows.',
                    'key_features' => '["Dynamic Literary Catalog Search & Multi-Criteria Filtering", "Dual Reading Themes (Warm Sand Light & Editorial Charcoal Dark)", "Multi-Format Book Purchase (Hardcover, Paperback, and Instant eBook)", "Integrated Secure Payment Gateway with Fast Checkout Flow", "Author Spotlight & Literary Editorial Publishing Sections"]',
                    'technologies' => '["Next.js", "React", "TypeScript", "Tailwind CSS", "Payment Gateway", "E-commerce UI"]',
                    'thumbnail' => '/assets/projects/ghafbooks-hero.png',
                    'cover_image' => '/assets/projects/ghafbooks-full.png',
                    'gallery_images' => '["/assets/projects/ghafbooks-hero.png", "/assets/projects/ghafbooks-preview.png", "/assets/projects/ghafbooks-full.png"]',
                    'live_url' => 'https://ghafbooksandmedia.com/',
                    'play_store_url' => null,
                    'app_store_url' => null,
                    'is_featured' => 1,
                    'is_published' => 1,
                    'display_order' => 2
                ],
                [
                    'title' => 'Prime Time Typing Services',
                    'slug' => 'prime-time-typing',
                    'category' => 'Business Website Development',
                    'client' => 'Prime Time Typing Services (Abu Dhabi, UAE)',
                    'tagline' => 'Comprehensive government document clearing & corporate typing portal in Abu Dhabi.',
                    'short_description' => 'A professional UAE business website designed to present typing, documentation and business services.',
                    'overview' => 'Prime Time Typing Services is an authorized UAE document processing and government clearance center located in Madinat Zayed, Abu Dhabi. They provide expedited processing for Tasheel, MOHRE Labour Permits, ICP Residency Visas, Emirates ID, Tamm, and MOFA attestations. Appzio designed an intuitive business portal that organizes complex clearance procedures and converts visits into customer consultations.',
                    'objectives' => 'Present over 30+ official UAE government clearance services in a clear, accessible structure; provide direct WhatsApp consultation access; rank strongly for high-intent document typing searches in Abu Dhabi.',
                    'challenges' => 'Presenting multi-layered administrative processes without confusing customers; catering to both English and Arabic speakers; prioritizing mobile telephone and WhatsApp outreach.',
                    'solutions' => 'Structured services by issuing authority (Tasheel, MOHRE, ICP, Tamm), created step-by-step document requirement checklists, integrated instant WhatsApp routing, and embedded local Abu Dhabi business metadata.',
                    'key_features' => '["Structured Government Service Directory (Tasheel, MOHRE, ICP, Tamm, MOFA)", "Bilingual Architecture (English & Arabic) for UAE Residents & Corporates", "One-Tap WhatsApp Consultation & Express Document Evaluation", "Comprehensive Document Checklist & Eligibility Breakdown", "Fast Mobile-First Interface with Zero Clutter"]',
                    'technologies' => '["React", "Tailwind CSS", "Vite", "Schema.org", "Responsive UI"]',
                    'thumbnail' => '/assets/projects/primetime-preview.png',
                    'cover_image' => '/assets/projects/primetime-full.png',
                    'gallery_images' => '["/assets/projects/primetime-preview.png", "/assets/projects/primetime-full.png"]',
                    'live_url' => 'https://primetimetypingservice.com/',
                    'play_store_url' => null,
                    'app_store_url' => null,
                    'is_featured' => 1,
                    'is_published' => 1,
                    'display_order' => 3
                ],
                [
                    'title' => 'Mikhael Gold & Diamonds',
                    'slug' => 'mikhael-gold-diamonds',
                    'category' => 'Luxury Website Development',
                    'client' => 'Mikhael Gold & Diamonds (Kerala, India)',
                    'tagline' => 'Royal handcrafted Kerala jewellery & certified diamond bridal showcase.',
                    'short_description' => 'A premium jewellery website concept featuring an elegant visual presentation and luxury-inspired design.',
                    'overview' => 'Mikhael Gold & Diamonds showcases handcrafted BIS-hallmarked 22K gold jewellery, Kasu Mala, Palakka Mala, temple jhumkas, and certified diamonds. Appzio developed a luxury digital showcase featuring royal heritage aesthetic, classical serif typography, and tactile visual storytelling.',
                    'objectives' => 'Translate the timeless luxury and artisan heritage of South Indian bridal jewellery to a premium digital environment; highlight hallmark purity and diamond certification; enable private showroom booking.',
                    'challenges' => 'Displaying high-resolution gold textures and intricate diamond craft smoothly across devices; conveying luxury prestige without visual clutter.',
                    'solutions' => 'Crafted an editorial layout with royal accents, fluid image zoom previews, transparent purity certification guides, and bridal appointment inquiry flows.',
                    'key_features' => '["Editorial Showcase of Bridal Sets, Kasu Mala, and Certified Diamonds", "Classical Serif Typography & Refined Luxury Presentation", "BIS 916 Hallmark Certification & Diamond Grade Informational Modules", "Interactive Jewellery Lookbook with High-Fidelity Previews", "Direct Private Bridal Consultation Booking Flow"]',
                    'technologies' => '["React", "Tailwind CSS", "Framer Motion", "Luxury UI", "Responsive Design"]',
                    'thumbnail' => '/assets/projects/mikhaelgold-preview.png',
                    'cover_image' => '/assets/projects/mikhaelgold-full.png',
                    'gallery_images' => '["/assets/projects/mikhaelgold-preview.png", "/assets/projects/mikhaelgold-full.png"]',
                    'live_url' => 'https://jinshadnu.github.io/mikhael-gold/',
                    'play_store_url' => null,
                    'app_store_url' => null,
                    'is_featured' => 1,
                    'is_published' => 1,
                    'display_order' => 4
                ],
                [
                    'title' => 'Carepoint Auto Hub',
                    'slug' => 'carepoint-auto-hub',
                    'category' => 'Business Website Development',
                    'client' => 'Carepoint Auto Hub (Kerala, India)',
                    'tagline' => 'High-performance automotive detailing & car care digital service platform.',
                    'short_description' => 'A professional automotive website designed to showcase services and establish a strong digital business presence.',
                    'overview' => 'Carepoint Auto Hub is a modern automotive service and detailing facility located in Vadakkekad, Kerala, offering premium snow foam car washes, 3D wheel alignment, ceramic detailing, paint correction, and accessories. Appzio built an energetic, high-contrast digital service portal designed to maximize walk-in service bookings.',
                    'objectives' => 'Distinguish professional multi-step detailing packages from basic washes; showcase service bays and equipment; provide instant mobile booking and directions.',
                    'challenges' => 'Designing for busy car owners on mobile devices who need immediate information on packages, pricing, and location.',
                    'solutions' => 'Engineered an action-oriented mobile layout with high-contrast service cards, package comparison tables, direct WhatsApp booking shortcuts, and integrated Google Maps navigation.',
                    'key_features' => '["Automotive Detailing & Maintenance Service Catalog", "Clear Package Breakdown (Foam Wash, 3D Alignment, Ceramic Detailing)", "1-Tap Direct WhatsApp Service Booking & Inquiries", "Customer Testimonials & Before/After Detailing Highlights", "Fast Mobile-Optimized Performance for On-The-Go Drivers"]',
                    'technologies' => '["React", "Tailwind CSS", "Vite", "Lucide React", "Mobile UX"]',
                    'thumbnail' => '/assets/projects/carepoint-preview.png',
                    'cover_image' => '/assets/projects/carepoint-full.png',
                    'gallery_images' => '["/assets/projects/carepoint-preview.png", "/assets/projects/carepoint-full.png"]',
                    'live_url' => 'https://jinshadnu.github.io/Carepoint-Auto-Hub/',
                    'play_store_url' => null,
                    'app_store_url' => null,
                    'is_featured' => 1,
                    'is_published' => 1,
                    'display_order' => 5
                ],
                [
                    'title' => 'Bestie Detergent Products',
                    'slug' => 'bestie-detergents',
                    'category' => 'Business Website Development',
                    'client' => 'Bestie Detergent Products (Changaramkulam, Kerala)',
                    'tagline' => 'Experience the power of perfect clean — modern FMCG brand & product showcase.',
                    'short_description' => 'A high-impact FMCG brand website showcasing liquid detergents, dishwash, floor cleaners, and wholesale supply across Kerala.',
                    'overview' => 'Bestie Detergent Products is a fast-growing FMCG cleaning and detergent brand based in Changaramkulam, Kerala. Appzio engineered a vibrant, high-speed product showcase website featuring smooth motion choreography, structured local SEO schemas, product catalog highlights, and direct wholesale WhatsApp enquiry channels.',
                    'objectives' => 'Establish a strong consumer and distributor brand identity online; showcase the complete range of laundry liquids, dishwash, and floor cleaners; capture direct retail and bulk distributor enquiries.',
                    'challenges' => 'Presenting multiple household cleaning SKUs with crisp visual polish and smooth 3D/motion accents while keeping mobile load speeds instantaneous.',
                    'solutions' => 'Built a modern React and Tailwind CSS frontend with preloaded WebP hero visuals, smooth scrolling, Schema.org LocalBusiness structured data, and one-tap distributor WhatsApp routing.',
                    'key_features' => '["Complete FMCG Product Showcase (Laundry Liquid, Dishwash, Floor Cleaners)", "Preloaded WebP Visual Architecture & Smooth Motion Choreography", "LocalBusiness & FMCG Schema.org Structured Data for Kerala SEO", "Direct Retail & Bulk Distributor WhatsApp Enquiry Routing", "Mobile-First High-Speed Performance Across All Devices"]',
                    'technologies' => '["React", "Tailwind CSS", "Framer Motion", "Three.js", "Local SEO"]',
                    'thumbnail' => '/assets/projects/bestie-hero.jpg',
                    'cover_image' => '/assets/projects/bestie-preview.webp',
                    'gallery_images' => '["/assets/projects/bestie-hero.jpg", "/assets/projects/bestie-preview.webp"]',
                    'live_url' => 'https://bestiedetergents.com/',
                    'play_store_url' => null,
                    'app_store_url' => null,
                    'is_featured' => 1,
                    'is_published' => 1,
                    'display_order' => 6
                ],
                [
                    'title' => 'Prime Time ERP',
                    'slug' => 'primetime-erp',
                    'category' => 'ERP & Billing Software',
                    'client' => 'Prime Time Typing Services (Abu Dhabi, UAE)',
                    'tagline' => 'Custom enterprise ERP, UAE VAT invoicing, and typing-center operations software.',
                    'short_description' => 'A tailored ERP and billing software suite managing customer transactions, government fee ledgers, automated UAE VAT invoices, and multi-staff reporting.',
                    'overview' => 'Prime Time ERP is a bespoke operational and financial management system engineered by Appzio for UAE typing and document clearing centers. It unifies daily service billing, government fee vs. service charge accounting, corporate credit accounts, automated UAE FTA-compliant VAT invoicing, and real-time profit & cash-drawer reconciliation.',
                    'objectives' => 'Replace error-prone spreadsheets with a single real-time ERP; separate government fees from taxable service charges for accurate UAE VAT filing; track corporate client balances and staff productivity.',
                    'challenges' => 'Handling complex split-tax invoicing (non-taxable government charges alongside 5% UAE VAT service fees) at high counter speed without slowing down staff.',
                    'solutions' => 'Engineered a fast, keyboard-friendly billing & ERP architecture with automated split-VAT calculations, instant PDF/thermal receipt printing, corporate ledger statements, and role-based executive dashboards.',
                    'key_features' => '["UAE FTA-Compliant Split-VAT Invoicing (Govt Fee + 5% VAT Service Charge)", "Corporate Client Credit Ledgers & Automated Statement Generation", "Real-Time Cash Drawer, Card & Bank Reconciliation", "Multi-Staff Performance Tracking & Role-Based Access Control (RBAC)", "Instant PDF & Thermal Receipt Printing with WhatsApp Dispatch"]',
                    'technologies' => '["React", "Node.js", "PostgreSQL", "UAE VAT Engine", "Thermal POS"]',
                    'thumbnail' => '/assets/projects/apex-cover.png',
                    'cover_image' => '/assets/projects/apex-cover.png',
                    'gallery_images' => '["/assets/projects/apex-cover.png"]',
                    'live_url' => '',
                    'play_store_url' => null,
                    'app_store_url' => null,
                    'is_featured' => 1,
                    'is_published' => 1,
                    'display_order' => 7
                ]
            ];

            $insertStmt = $pdo->prepare("INSERT INTO projects (title, slug, category, client, tagline, short_description, overview, objectives, challenges, solutions, key_features, technologies, thumbnail, cover_image, gallery_images, live_url, play_store_url, app_store_url, is_featured, is_published, display_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            foreach ($projects as $p) {
                $insertStmt->execute([
                    $p['title'], $p['slug'], $p['category'], $p['client'], $p['tagline'],
                    $p['short_description'], $p['overview'], $p['objectives'], $p['challenges'],
                    $p['solutions'], $p['key_features'], $p['technologies'], $p['thumbnail'],
                    $p['cover_image'], $p['gallery_images'], $p['live_url'], $p['play_store_url'] ?? null,
                    $p['app_store_url'] ?? null, $p['is_featured'], $p['is_published'], $p['display_order']
                ]);
            }
        }

        // Testimonials seed
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM testimonials");
        if ((int)($stmt->fetch()['count'] ?? 0) === 0) {
            $testimonials = [
                [
                    'client_name' => 'Alexander Wright',
                    'client_title' => 'Chief Technology Officer',
                    'company' => 'Aether Financial Technologies (London, UK)',
                    'review' => 'Working with APPZIO was a game-changer for our fintech product launch. Their technical mastery of Flutter and backend architecture ensured our app delivered bank-grade reliability with an exceptionally refined, modern interface. They hit every milestone ahead of schedule.',
                    'rating' => 5,
                    'avatar_url' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
                    'display_order' => 1
                ],
                [
                    'client_name' => 'Rashid Al-Maktoum',
                    'client_title' => 'Managing Director',
                    'company' => 'Novus Freight Logistics (Dubai, UAE)',
                    'review' => 'APPZIO engineered our regional logistics portal from the ground up. Their team has rare dual-competence: deep architectural knowledge coupled with an intuitive eye for premium UX. Our dispatch times plummeted by 40% in the first quarter of deployment.',
                    'rating' => 5,
                    'avatar_url' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
                    'display_order' => 2
                ],
                [
                    'client_name' => 'Elena Rossi',
                    'client_title' => 'Principal Architect & Partner',
                    'company' => 'Krona Architectural Studio (Milan, Italy)',
                    'review' => 'We approached APPZIO with an uncompromising aesthetic vision for our architectural portfolio. They translated our concepts into a silky-smooth, responsive digital reality. Our international client inquiries surged immediately.',
                    'rating' => 5,
                    'avatar_url' => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80',
                    'display_order' => 3
                ],
                [
                    'client_name' => 'Dr. Julian Weber',
                    'client_title' => 'Head of Medical Operations',
                    'company' => 'Lumina Health Group (Munich, Germany)',
                    'review' => 'Building desktop software for healthcare requires absolute precision and zero margin for error. APPZIO delivered an offline-first desktop suite that our clinical staff enjoys using every single day. Their ongoing support is unmatched.',
                    'rating' => 5,
                    'avatar_url' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
                    'display_order' => 4
                ]
            ];

            $insertStmt = $pdo->prepare("INSERT INTO testimonials (client_name, client_title, company, review, rating, avatar_url, display_order) VALUES (?, ?, ?, ?, ?, ?, ?)");
            foreach ($testimonials as $t) {
                $insertStmt->execute([
                    $t['client_name'], $t['client_title'], $t['company'], $t['review'], $t['rating'], $t['avatar_url'], $t['display_order']
                ]);
            }
        }

        // FAQs seed
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM faqs");
        if ((int)($stmt->fetch()['count'] ?? 0) === 0) {
            $faqs = [
                [
                    'question' => 'What services does APPZIO provide?',
                    'answer' => 'APPZIO specializes in full-lifecycle digital product development: high-performance Websites, cross-platform Mobile Applications (Android & iOS with Flutter/Kotlin), Desktop Software (macOS, Windows, Linux), Custom Enterprise Software, UI/UX Design Systems, API Development, and 24/7 SLA Maintenance & Optimization.',
                    'display_order' => 1
                ],
                [
                    'question' => 'Can you develop both websites and mobile applications?',
                    'answer' => 'Yes, absolutely. We frequently engineer end-to-end product ecosystems where web apps, customer mobile apps, and administrative backend portals share a centralized, unified API and design system for seamless business continuity.',
                    'display_order' => 2
                ],
                [
                    'question' => 'Do you develop custom desktop applications?',
                    'answer' => 'Yes. We specialize in cross-platform desktop applications (built with Flutter Desktop, Electron, and C++ runtimes) engineered for heavy data workflows, local hardware interfacing (scanners, printers, medical devices), and robust offline performance.',
                    'display_order' => 3
                ],
                [
                    'question' => 'Can you work with international clients?',
                    'answer' => 'Yes. We proudly collaborate with startups, SMEs, and international companies across India, UAE, Saudi Arabia, Qatar, Europe, the UK, and North America. We accommodate global time zones, provide bilingual project management, and execute contracts with complete NDA confidentiality.',
                    'display_order' => 4
                ],
                [
                    'question' => 'How does your development process work?',
                    'answer' => 'Our 6-step engineering methodology comprises: 1. Discovery (goals and architecture mapping), 2. Planning (user stories and roadmap), 3. Design (Figma UI/UX & interactive prototypes), 4. Development (clean, modular code), 5. Quality Assurance (performance & vulnerability testing), and 6. Launch & Ongoing SLA Support.',
                    'display_order' => 5
                ],
                [
                    'question' => 'Do you provide maintenance and support after launch?',
                    'answer' => 'Yes. Every project includes complimentary post-launch support. Additionally, we provide monthly maintenance packages encompassing server monitoring, security patching, OS version compatibility updates, and continuous feature expansion.',
                    'display_order' => 6
                ],
                [
                    'question' => 'How can I get a project quotation?',
                    'answer' => 'You can submit our Project Enquiry form or reach out directly via WhatsApp or email (contact@appzio.com). We will analyze your specifications and provide a detailed scope breakdown, timeline estimate, and milestone quotation within 24 to 48 hours.',
                    'display_order' => 7
                ]
            ];

            $insertStmt = $pdo->prepare("INSERT INTO faqs (question, answer, display_order) VALUES (?, ?, ?)");
            foreach ($faqs as $f) {
                $insertStmt->execute([$f['question'], $f['answer'], $f['display_order']]);
            }
        }

        // Blog seed
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM blogs");
        if ((int)($stmt->fetch()['count'] ?? 0) === 0) {
            $blogs = [
                [
                    'title' => 'Why Cross-Platform Flutter is Dominating Enterprise Mobile Development in 2026',
                    'slug' => 'why-flutter-dominates-enterprise-mobile-2026',
                    'excerpt' => 'An in-depth analysis of Flutter’s architectural maturity, rendering speed, and why global brands are consolidating iOS and Android codebases into a single resilient codebase.',
                    'content' => "## The Evolution of Cross-Platform Engineering\n\nFor years, software architects had to make an unenviable trade-off: build twice with native Swift and Kotlin, or accept compromise through hybrid web wrappers. Flutter disrupted that paradigm by rendering directly to the GPU via Impeller.\n\n### 1. Unified Engineering Velocity\nMaintaining separate codebases for iOS and Android creates feature parity drift, doubled bug triage, and extended release cycles. With Flutter, a single cross-functional squad builds, tests, and deploys simultaneous releases across both platforms.\n\n### 2. Native GPU-Level Performance\nBy bypassing web-view abstractions, Flutter delivers sustained 60fps and 120fps animations even across entry-level Android devices in high-growth international markets.\n\n### 3. Consistency Across Design Systems\nCustom typography, bespoke micro-interactions, and complex navigational hierarchies render with pixel-perfect fidelity across varied screen dimensions and aspect ratios.",
                    'category' => 'Mobile Engineering',
                    'author' => 'Jinshad N.U',
                    'read_time' => '6 min read',
                    'cover_image' => 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80',
                    'tags' => 'Flutter, Mobile, Dart, Performance, Cross-Platform',
                    'seo_title' => 'Why Flutter is Dominating Enterprise Mobile Development in 2026 | APPZIO',
                    'seo_description' => 'Discover how Flutter empowers businesses to build native-speed iOS and Android apps from a single unified codebase.',
                    'is_published' => 1
                ],
                [
                    'title' => 'Architecting High-Performance Headless Web Platforms for Modern Agencies',
                    'slug' => 'architecting-high-performance-headless-web-platforms',
                    'excerpt' => 'How decoupling frontend presentation with React and Tailwind from high-throughput REST APIs delivers unmatched page speed, SEO rankings, and total operational flexibility.',
                    'content' => "## The Death of Monolithic Web Systems\n\nTraditional monolithic websites bundle presentation, database management, and business logic into a single rigid layer. When visitor traffic spikes, the entire stack suffers latency.\n\n### The Headless Advantage\nBy separating the presentation layer (built with React, Vite, and Tailwind CSS) from a lightning-fast PHP 8+ REST API, agencies unlock:\n\n- Sub-second first contentful paint (FCP)\n- Flawless Core Web Vitals scoring\n- True multitenant scalability\n- Zero downtime frontend deployments\n\nAt APPZIO, we engineer digital products with this exact separation of concerns, providing our clients with enterprise-grade stability at an agile development cadence.",
                    'category' => 'Web Architecture',
                    'author' => 'APPZIO Engineering',
                    'read_time' => '5 min read',
                    'cover_image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
                    'tags' => 'React, Web Architecture, PHP, REST API, Performance',
                    'seo_title' => 'Architecting High-Performance Headless Web Platforms | APPZIO',
                    'seo_description' => 'Learn how modern decoupled web architectures supercharge performance and conversion rates for modern businesses.',
                    'is_published' => 1
                ],
                [
                    'title' => 'UI/UX Principles That Convert: Building Trust in High-Value B2B Digital Products',
                    'slug' => 'ui-ux-principles-that-convert-high-value-b2b',
                    'excerpt' => 'Why minimalist editorial typography, purposeful negative space, and cohesive micro-interactions are the secret weapons of world-class digital agency websites.',
                    'content' => "## The Psychology of Digital Trust\n\nWhen high-ticket clients or international enterprise decision-makers land on your website, they form an assessment within 50 milliseconds. Generic layouts, chaotic gradients, and cluttered navigation signal amateur execution.\n\n### Key Principles of Modern Digital Agency Design:\n\n1. **Intentional White Space:** Generous margins and breathing room allow your portfolio pieces and value proposition to command respect.\n2. **Sophisticated Typography:** Pairing an editorial display font with a crisp, geometric sans-serif communicates confidence.\n3. **Restrained Gradients & Glows:** Gradients should elevate focal actions—like primary CTAs and active states—rather than overwhelming the layout.\n4. **Frictionless Inquiries:** A project enquiry form must feel conversational, structured, and reassuring.",
                    'category' => 'UI/UX Design',
                    'author' => 'APPZIO Creative Studio',
                    'read_time' => '4 min read',
                    'cover_image' => 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
                    'tags' => 'UI/UX, Agency Design, Product Design, Conversion',
                    'seo_title' => 'UI/UX Principles That Convert in High-Value B2B | APPZIO',
                    'seo_description' => 'Master the visual design and user experience strategies that transform casual visitors into high-value clients.',
                    'is_published' => 1
                ]
            ];

            $insertStmt = $pdo->prepare("INSERT INTO blogs (title, slug, excerpt, content, category, author, read_time, cover_image, tags, seo_title, seo_description, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            foreach ($blogs as $b) {
                $insertStmt->execute([
                    $b['title'], $b['slug'], $b['excerpt'], $b['content'], $b['category'],
                    $b['author'], $b['read_time'], $b['cover_image'], $b['tags'],
                    $b['seo_title'], $b['seo_description'], $b['is_published']
                ]);
            }
        }
    }
}
