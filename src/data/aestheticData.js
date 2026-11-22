export const AESTHETIC_CATEGORIES = [
  'All',
  'Facial Glow',
  'Anti-Aging',
  'Laser Treatments',
  'Clarifying & Peels',
  'Hair & Scalp',
];

export const AESTHETIC_TREATMENTS = [
  {
    id: 'aes-1',
    title: 'HydraFacial MD® 7-Step Deep Detox',
    category: 'Facial Glow',
    tagline: 'Instant Red-Carpet Radiance & Vortex Blackhead Extraction',
    description: 'Medical-grade hydra-dermabrasion combining vortex deep pore extraction, lactic & glycolic micro-exfoliation, hyaluronic acid hydration infusion, and soothing LED phototherapy.',
    image: '/assets/aesthetic/hydrafacial.jpg',
    technology: 'Vortex-Fusion® Technology & Blue/Red LED',
    idealFor: 'Clogged Pores, Dull Complexion, Dehydration & Congested T-Zone',
    downtime: 'Zero Downtime',
    results: 'Instant Dewy Glow (Lasts 3–4 Weeks)',
    duration: '45 mins',
    features: [
      'Painless vortex suction of blackheads & debris',
      'Targeted infusion of peptides & antioxidants',
      'Includes calming LED phototherapy soothing mask',
      'Safe for all skin types, immediate makeup readiness'
    ],
    protocol: [
      'Step 1: Gentle Lymphatic Drainage',
      'Step 2: Deep Cleansing & Glycolic Exfoliation',
      'Step 3: Vacuum Extraction of Impurities',
      'Step 4: Hyaluronic Acid & Peptide Infusion',
      'Step 5: Medical LED Light Rejuvenation'
    ]
  },
  {
    id: 'aes-2',
    title: 'Botox® Dynamic Wrinkle Smoothing',
    category: 'Anti-Aging',
    tagline: 'Natural Facial Expression Preservation with US-FDA Neuromodulators',
    description: 'Precision anti-wrinkle micro-injections targeting forehead horizontal lines, glabella frown lines, crow’s feet around eyes, gummy smile reduction, and masseter jaw slimming for facial harmonization.',
    image: '/assets/aesthetic/botox.jpg',
    technology: 'Allergan Botox® / Xeomin® (US-FDA Approved)',
    idealFor: 'Forehead Creases, Crow’s Feet, Frown Lines & Gummy Smiles',
    downtime: 'Minimal (2–4 hours redness)',
    results: 'Onset in 3–5 days, lasts 4–6 months',
    duration: '30 mins',
    features: [
      'Sub-millimeter micro-needle injection technique',
      'Preserves natural facial mobility — never frozen',
      'Doctor-administered facial muscle mapping',
      'Complimentary 14-day touch-up assessment'
    ],
    protocol: [
      'Comprehensive 3D facial muscle dynamics assessment',
      'High-potency topical numbing applied for 15 minutes',
      'Micro-droplet injections at key neuromuscular junctions',
      'Post-procedure cooling compress and care guidelines'
    ]
  },
  {
    id: 'aes-3',
    title: 'Hyaluronic Lip & Facial Contouring',
    category: 'Anti-Aging',
    tagline: 'Sculpted Cheekbones, Hydrated Lips & Balanced Facial Symmetry',
    description: 'High-cohesive cross-linked hyaluronic acid dermal fillers crafted to restore volume loss, smooth deep nasolabial laugh lines, refine lip contour, and sculpt the chin and jawline with natural proportion.',
    image: '/assets/aesthetic/lip_filler.jpg',
    technology: 'Juvéderm® Ultra XC & Voluma / Restylane®',
    idealFor: 'Thin Lips, Marionette Lines, Sunken Cheeks & Chin Retrusion',
    downtime: '1–2 days mild swelling',
    results: 'Instant results, lasts 12–18 months',
    duration: '40 mins',
    features: [
      'Integrated lidocaine for virtually painless delivery',
      'Reversible, safe biocompatible hyaluronic matrix',
      'Customized lip architecture (Russian or Classical technique)',
      'Immediate volumization with soft, natural texture'
    ],
    protocol: [
      'Facial profile harmony and golden ratio proportion mapping',
      'Topical anesthetic cream & gentle nerve block if requested',
      'Micro-cannula / micro-needle precision placement',
      'Gentle sculpting and symmetry verification'
    ]
  },
  {
    id: 'aes-4',
    title: 'Hollywood Carbon Laser Rejuvenation',
    category: 'Laser Treatments',
    tagline: 'Q-Switched Nd:YAG Laser Porcelain Glow & Pore Tightening',
    description: 'Liquid medical carbon lotion penetrates deep into pores to absorb sebum and contaminants, followed by Q-switched Nd:YAG laser pulses that vaporize impurities, stimulate neocollagenesis, and erase stubborn sun spots.',
    image: '/assets/aesthetic/carbon_laser.jpg',
    technology: 'Q-Switched Nd:YAG 1064nm Dual-Pulse Laser',
    idealFor: 'Enlarged Pores, Active Acne, Oily Skin & Sun Hyperpigmentation',
    downtime: 'Zero Downtime',
    results: 'Silky smooth texture & pore shrinkage from 1st session',
    duration: '40 mins',
    features: [
      'Ablates clogged sebum and eliminates acne-causing bacteria',
      'Stimulates deep dermal collagen contraction',
      'Instant lightening of surface tan and uneven pigmentation',
      'Zero peeling or social downtime — immediate return to routine'
    ],
    protocol: [
      'Double cleanse and gentle botanical degreasing',
      'Application of organic nano-carbon suspension',
      'Protective optical shielding for patient eyes',
      'Two-pass Q-Switched laser photo-acoustic toning',
      'Calming botanical aloe mask and broad-spectrum SPF 50+'
    ]
  },
  {
    id: 'aes-5',
    title: 'Medical Clarifying & Glow Peels',
    category: 'Clarifying & Peels',
    tagline: 'Customized Dermatological Peels for Melasma & Pigmentation',
    description: 'Physician-grade multi-acid formulations (Glycolic, Salicylic, Ferulic, TCA, and L-Arginine) tailored to resurface dead epidermal layers, lighten stubborn melasma, refine rough texture, and reveal glass skin radiance.',
    image: '/assets/aesthetic/chemical_peel.jpg',
    technology: 'Medical-Grade AHA, BHA & Retinol Peels',
    idealFor: 'Melasma, Post-Acne Dark Spots, Rough Texture & Sun Damage',
    downtime: '1–3 days micro-flaking (optional gentle peels zero downtime)',
    results: 'Luminous tone & even texture across 3–4 sessions',
    duration: '30 mins',
    features: [
      'Customized pH and concentration matched to your Fitzpatrick skin type',
      'Safe for sensitive Indian and Asian skin tones',
      'Targets stubborn epidermal and dermal pigmentation',
      'Post-peel soothing antioxidant barrier serum included'
    ],
    protocol: [
      'Digital skin analysis checking sebum and sensitivity levels',
      'Targeted barrier protection on sensitive facial contours',
      'Layered application of acid peel under monitored timing',
      'Neutralizing rinse and cold cryo-roller soothing massage',
      'Hydrating hyaluronic lock and medical barrier cream'
    ]
  },
  {
    id: 'aes-6',
    title: 'Fractional RF Microneedling (MNRF)',
    category: 'Anti-Aging',
    tagline: 'Deep Dermal Remodeling for Acne Scars & Skin Tightening',
    description: 'Gold-plated insulated micro-needles penetrate deep into the reticular dermis delivering targeted radiofrequency thermal energy, stimulating massive new collagen and elastin production to smooth cratered scars and firm sagging skin.',
    image: '/assets/aesthetic/microneedling.jpg',
    technology: 'Fractional Micro-Needle Radiofrequency (MNRF)',
    idealFor: 'Deep Ice-Pick & Boxcar Acne Scars, Sagging Jowls & Large Pores',
    downtime: '24–48 hours mild sunburn sensation',
    results: 'Progressive remodeling over 3 months, permanent collagen lift',
    duration: '50 mins',
    features: [
      'Adjustable 0.5mm – 3.5mm depth targeting deep scar tissue',
      'Spares the epidermis, minimizing post-inflammatory pigmentation',
      'Combines mechanical microneedling with thermal RF energy',
      'Significant improvement in skin elasticity and firmness'
    ],
    protocol: [
      'High-grade topical numbing for 30 minutes for comfortable experience',
      'Antiseptic surgical cleansing of treatment zones',
      'Calibrated multi-depth fractional RF passes across face & neck',
      'Infusion of regenerative growth factor serum',
      'Cooling biocellulose calming mask application'
    ]
  },
  {
    id: 'aes-7',
    title: 'Autologous PRP Scalp & Hair Restoration',
    category: 'Hair & Scalp',
    tagline: 'High-Yield Platelet-Rich Plasma Growth Factor Therapy',
    description: 'Using the patient’s own concentrated blood platelets loaded with vascular endothelial and epidermal growth factors, autologous PRP is micro-injected into dormant hair follicles to arrest hair shedding and stimulate thicker hair density.',
    image: '/assets/aesthetic/hair_prp.jpg',
    technology: 'Centrifuged High-Yield Autologous PRF / PRP',
    idealFor: 'Androgenetic Alopecia, Postpartum Hair Thinning & Receding Hairline',
    downtime: 'Zero Downtime',
    results: 'Reduced shedding within 4 weeks; visible thickening in 3 months',
    duration: '45 mins',
    features: [
      '100% natural and biocompatible — zero risk of allergic rejection',
      'Up to 5x baseline concentration of platelet growth factors',
      'Micro-needle mesotherapy delivery for optimal follicle delivery',
      'Combined with scalp biotin and peptide revitalization spray'
    ],
    protocol: [
      'Painless blood draw (15ml) into specialized separator tubes',
      'High-precision centrifugation separating platelet-rich plasma',
      'Application of scalp topical cooling spray / anesthetic',
      'Precision micro-papular injections directly at follicle roots',
      'Post-care advice and personalized home trichology regimen'
    ]
  },
  {
    id: 'aes-body-polishing',
    title: 'Medical Microdermabrasion & Body Polishing',
    category: 'Clarifying & Peels',
    tagline: 'Advanced Mechanical Micro-Exfoliation for Silky Smooth, Glowing Skin',
    description: 'Precision diamond-tip microdermabrasion gently removes dull, dead outer epidermal cells while clinical exfoliating polish and botanical nutrients resurface rough skin, restore full-body radiance, and boost collagen.',
    image: '/assets/aesthetic/body_polishing.jpg',
    technology: 'Diamond-Tip Microdermabrasion & Herbal Body Polish',
    idealFor: 'Rough Skin Texture, Body Keratosis, Uneven Skin Tone & Dullness',
    downtime: 'Zero Downtime',
    results: 'Instant Silky Softness & Radiant Glow from 1st Session',
    duration: '60 mins',
    features: [
      'Gentle mechanical diamond-wand dead-cell exfoliation',
      'Customized organic and chemical-free exfoliating polish',
      'De-tans skin, unclogs pores, and stimulates dermal microcirculation',
      'Perfect pre-bridal and special occasion glow treatment'
    ],
    protocol: [
      'Step 1: Botanical deep skin cleansing and antiseptic prep',
      'Step 2: Calibrated diamond-head vacuum microdermabrasion',
      'Step 3: Multi-active botanical body polishing and nutrient massage',
      'Step 4: Soothing antioxidant hydration shield and SPF application'
    ]
  },
  {
    id: 'aes-laser-photo-facial',
    title: 'Laser Photo Facial (Photo Toning)',
    category: 'Laser Treatments',
    tagline: 'Targeted Light Energy to Even Out Skin & Fade Hyperpigmentation',
    description: 'A superficial, non-invasive laser light therapy that selectively targets excess melanin and vascular blemishes, evening out complexion, fading sun spots and freckles, and rejuvenating overall facial brightness.',
    image: '/assets/aesthetic/laser_photo_facial.jpg',
    technology: 'Dual-Wavelength Laser Photo Toning & IPL Rejuvenation',
    idealFor: 'Uneven Skin Tone, Sun Spots, Freckles & Superficial Pigmentation',
    downtime: 'Zero Downtime',
    results: 'Clearer, Evener Skin Tone Visible Across 2–3 Sessions',
    duration: '35 mins',
    features: [
      'Selective photothermal action breaks down dark pigment deposits',
      'Even out skin tone without peeling, burning, or social downtime',
      'Stimulates neocollagenesis for improved firmness and elasticity',
      'Integrated contact cooling crystal ensures complete comfort'
    ],
    protocol: [
      'Step 1: Gentle double cleansing and protective eye shielding',
      'Step 2: Application of chilled optical coupling gel',
      'Step 3: Multi-pass pulsed laser photo toning across face and neck',
      'Step 4: Soothing botanical aloe cooling compress and broad-spectrum SPF 50+'
    ]
  },
  {
    id: 'aes-co2-laser',
    title: 'Fractional CO2 Laser Resurfacing',
    category: 'Laser Treatments',
    tagline: 'Gold-Standard Micro-Ablative Remodeling for Deep Scars & Open Pores',
    description: 'Physician-administered fractional CO2 laser creates micro-thermal columns in the dermis, triggering rapid collagen synthesis and tissue remodeling to permanently smooth depressed acne scars, keloids, enlarged open pores, and stretch marks.',
    image: '/assets/aesthetic/co2_laser.jpg',
    technology: 'Fractional Micro-Beam CO2 Laser (10,600nm)',
    idealFor: 'Acne Scars, Keloid Removal, Enlarged Pores, Freckles & Stretch Marks',
    downtime: '3–5 days mild micro-crusting',
    results: 'Substantial Scar Reduction & Permanent Texture Remodeling',
    duration: '45 mins',
    features: [
      'Computer-scanned micro-beams spare adjacent healthy skin for rapid healing',
      'Deep dermal thermal contraction triggers continuous collagen building up to 6 months',
      'Clinically proven on stubborn ice-pick, boxcar scars, and xanthelasma',
      'Doctor-administered with hospital-grade sterile protocols and topical numbing'
    ],
    protocol: [
      'Step 1: Clinical antiseptic cleansing and 30-minute topical anesthetic',
      'Step 2: Micro-beam energy calibration matched to skin Fitzpatrick type',
      'Step 3: High-precision fractional scanner passes over targeted scar tissue',
      'Step 4: Application of regenerative post-laser peptide barrier and cold therapy'
    ]
  },
  {
    id: 'aes-laser-hair-reduction',
    title: 'Advanced Laser Hair Reduction',
    category: 'Laser Treatments',
    tagline: 'Triple-Wavelength Diode Ice Laser for Permanent Hair Freedom',
    description: 'High-power diode laser with chilled sapphire crystal contact cooling selectively targets melanin in active hair follicles, permanently reducing hair growth without affecting the surrounding skin across face, arms, legs, underarms, and full body.',
    image: '/assets/aesthetic/laser_hair_removal.jpg',
    technology: 'Triple Wavelength (755nm / 808nm / 1064nm) Diode Ice Laser',
    idealFor: 'Unwanted Face & Body Hair, In-grown Hairs, Beard Shaping & Bikini Area',
    downtime: 'Zero Downtime',
    results: '80–90% Permanent Reduction over 6–8 Planned Sessions',
    duration: '30–60 mins',
    features: [
      'Chilled -5°C sapphire crystal contact cooling for virtually painless sessions',
      'Safe and effective on all Indian skin tones (Fitzpatrick III–V)',
      'High-speed in-motion glide technology for rapid full-body treatments',
      'Permanently resolves painful razor burns, bumps, and ingrown follicles'
    ],
    protocol: [
      'Step 1: Skin and follicle density inspection by aesthetician',
      'Step 2: Gentle shaving of treatment zone and chilled gel application',
      'Step 3: Fast-gliding laser passes delivering calibrated thermal pulses to roots',
      'Step 4: Chilled soothing aloe application and sun protection instructions'
    ]
  },
  {
    id: 'aes-tattoo-removal',
    title: 'Q-Switched Laser Tattoo Removal',
    category: 'Laser Treatments',
    tagline: 'High-Energy Photoacoustic Laser Pigment Clearance Without Scars',
    description: 'Ultra-short nanosecond Q-Switched Nd:YAG laser pulses target tattoo ink deep in the dermis, shattering ink into microscopic dust that the body’s lymphatic system naturally clears, leaving the surrounding skin undamaged and scar-free.',
    image: '/assets/aesthetic/tattoo_removal.jpg',
    technology: 'Q-Switched Nd:YAG Nanosecond Laser (1064nm / 532nm)',
    idealFor: 'Amateur & Professional Tattoos, Dark & Multi-Color Pigments',
    downtime: '2–4 days mild pinpoint scab',
    results: 'Progressive Ink Fading Leading to Complete Clearance',
    duration: '25 mins',
    features: [
      'Photoacoustic shockwaves pulverize stubborn ink particles without burning skin',
      'Spares surrounding healthy tissue to prevent hypertrophic scarring',
      'Dual-wavelength technology tackles black, dark blue, red, and brown inks',
      'Topical numbing and chilled air cooling ensure comfortable sessions'
    ],
    protocol: [
      'Step 1: Ink depth assessment, test pulse, and topical numbing',
      'Step 2: Targeted high-frequency laser pulses delivered across inked zone',
      'Step 3: Immediate visual frosting check confirming pigment disintegration',
      'Step 4: Sterile antiseptic dressing and protective aftercare instructions'
    ]
  },
  {
    id: 'aes-rf-cautery',
    title: 'Radiofrequency (RF) Cautery Lesion Removal',
    category: 'Laser Treatments',
    tagline: 'Scar-Free Micro-Vaporization for Skin Tags, Moles & Warts',
    description: 'High-frequency radiofrequency micro-electrode instantly and painlessly vaporizes skin tags, raised moles, seborrheic keratosis, and warts with microscopic precision, minimal thermal spread, and cosmetically invisible healing.',
    image: '/assets/aesthetic/rf_cautery.jpg',
    technology: 'High-Frequency Radiofrequency (RF) Micro-Cautery',
    idealFor: 'Skin Tags on Neck & Eyelids, Facial Moles, Warts & Bipolar Hair',
    downtime: 'Minimal (tiny scab naturally sloughs off in 3–5 days)',
    results: 'Instant, Complete Removal in a Single Clinical Session',
    duration: '20 mins',
    features: [
      'Vaporizes lesion cells instantly without thermal burns to adjacent skin',
      'Virtually bloodless procedure with immediate hemostasis',
      'Performed under localized topical numbing for total patient ease',
      'Single-session permanent resolution with smooth cosmetic finish'
    ],
    protocol: [
      'Step 1: Clinical lesion evaluation and targeted antiseptic preparation',
      'Step 2: High-potency topical numbing or micro-local anesthesia infiltration',
      'Step 3: Micro-wire RF loop gently vaporizes lesion at pedicle base',
      'Step 4: Antibacterial barrier ointment applied with aftercare guidance'
    ]
  },
  {
    id: 'aes-pdo-threads',
    title: 'Non-Surgical PDO Thread Lift',
    category: 'Anti-Aging',
    tagline: 'Instant V-Shape Contouring & Long-Term Collagen Neogenesis',
    description: 'US-FDA approved bio-absorbable polydioxanone (PDO) barbed and mono threads are placed under the skin to mechanically reposition sagging cheeks, sharpen jawline definition, and stimulate ongoing neocollagenesis for natural rejuvenation.',
    image: '/assets/aesthetic/thread_lift.jpg',
    technology: 'US-FDA Approved Polydioxanone (PDO) Cog & Mono Threads',
    idealFor: 'Sagging Jowls, Deep Marionette Lines, Blurring Jawline & Midface Droop',
    downtime: '2–3 days mild tenderness / swelling',
    results: 'Instant Visible Structural Lift; Collagen Tightening Lasts 12–18 Months',
    duration: '45 mins',
    features: [
      'Immediate mechanical lift with zero scalpel incisions or visible scars',
      'Threads dissolve safely through natural hydrolysis over 6–8 months leaving fresh collagen',
      'Customized vector mapping maintains natural, expressive facial movement',
      'Administered via blunt-tip micro-cannulas to minimize bruising and trauma'
    ],
    protocol: [
      'Step 1: 3D facial mobility analysis and vector tension line mapping',
      'Step 2: Local anesthesia infiltration ensuring painless comfort',
      'Step 3: Gentle cannula insertion and bi-directional thread anchoring',
      'Step 4: Vector tension trimming, symmetry verification, and cooling compress'
    ]
  },
  {
    id: 'aes-vampire-facial',
    title: 'Lamia Radiant Vampire Facial (Face PRP)',
    category: 'Facial Glow',
    tagline: 'Autologous Platelet Growth Factors for Deep Cellular Collagen Renewal',
    description: 'Concentrated autologous platelet-rich plasma (PRP) drawn from your own blood is delivered into the facial dermis via medical microneedling, stimulating powerful fibroblast activity, smoothing micro-wrinkles, and brightening stubborn dark circles.',
    image: '/assets/aesthetic/vampire_facial.jpg',
    technology: 'Centrifuged Autologous PRP & Micro-Needling Infusion',
    idealFor: 'Under-Eye Dark Circles, Fine Lines, Dull Complexion & Loss of Elasticity',
    downtime: '24 hours mild pinkness',
    results: 'Luminous Glow in 7–10 Days; Progressive Firming over 3 Months',
    duration: '50 mins',
    features: [
      '100% natural and biocompatible with zero chance of allergic reaction',
      'Rich in PDGF, VEGF, and EGF growth factors that wake dormant skin cells',
      'Dramatically improves persistent dark under-eye hollows and dullness',
      'Strict sterile centrifuge separation protocol administered by Dr. Bharti'
    ],
    protocol: [
      'Step 1: Gentle blood collection into sterile anticoagulant separator tubes',
      'Step 2: Medical centrifugation separating platelet-rich growth plasma',
      'Step 3: Deep antiseptic facial prep and 20-minute topical numbing',
      'Step 4: Micro-needling transdermal infusion of golden PRP and soothing biocellulose mask'
    ]
  },
  {
    id: 'aes-semi-permanent-makeup',
    title: 'Semi-Permanent Makeup & BB-Glow',
    category: 'Facial Glow',
    tagline: 'Digital Micro-Pigmentation for Flawless Everyday Brows & Luminous Skin',
    description: 'State-of-the-art micro-pigmentation techniques delivering natural feather-stroke microblading, powdery ombre brows, lash-defining eyeliner, lip blush, and meso-infused BB-Glow foundation effect for effortless morning radiance.',
    image: '/assets/aesthetic/semi_permanent_makeup.jpg',
    technology: 'Digital Micro-Pigmentation Pen & Organic Hypoallergenic Pigments',
    idealFor: 'Sparse Eyebrows, Pale Lips, Uneven Tone & Wake-Up Ready Makeup',
    downtime: '2–3 days mild micro-flaking',
    results: 'Long-Lasting Natural Elegance for 18–24 Months',
    duration: '60–90 mins',
    features: [
      'Sterile single-use micro-needles and certified organic mineral pigments',
      'Customized pigment shade matching your natural undertones and hair color',
      'BB-Glow infuses peptide serum and mineral coverage for a lit-from-within glow',
      'Topical medical numbing ensures a comfortable, pain-free experience'
    ],
    protocol: [
      'Step 1: Precise Golden Ratio facial symmetry mapping and brow/lip outline pre-draw',
      'Step 2: High-potency topical numbing applied for 20 minutes',
      'Step 3: Micro-pigmentation feathering and layered organic pigment deposit',
      'Step 4: Soothing restorative balm application and personalized aftercare kit'
    ]
  },
  {
    id: 'aes-dandruff-mesopeel',
    title: 'Scalp Mesopeel & Anti-Dandruff Therapy',
    category: 'Hair & Scalp',
    tagline: 'Dermatological Keratolytic Exfoliation to Eradicate Flakes & Itch',
    description: 'A clinical scalp peel combining salicylic acid, zinc pyrithione, and botanical anti-fungal complexes to dissolve stubborn seborrheic crusts, unblock clogged follicle ostia, regulate scalp sebum, and halt flake-induced shedding.',
    image: '/assets/aesthetic/dandruff_treatment.jpg',
    technology: 'Clinical Scalp Keratolytic Mesopeel & High-Frequency Sanitization',
    idealFor: 'Stubborn Dandruff, Seborrheic Scalp Flakes, Itchiness & Scalp Folliculitis',
    downtime: 'Zero Downtime',
    results: 'Instant Flake Clearance and Calmed Scalp from the Very 1st Session',
    duration: '40 mins',
    features: [
      'Dissolves adherent dandruff crusts and unclogs congested follicle roots',
      'Normalizes scalp microbiome and suppresses excess Malassezia fungal growth',
      'Soothes persistent itchiness, redness, and scalp inflammation',
      'Completely safe for sensitive scalps and chemically treated hair'
    ],
    protocol: [
      'Step 1: Trichoscopy analysis assessing scalp redness and flake severity',
      'Step 2: Sectional application of dermatological keratolytic mesopeel',
      'Step 3: High-frequency ozone wand purifying and stimulating root circulation',
      'Step 4: Application of calming botanical scalp tonic and home care regimen'
    ]
  },
  {
    id: 'aes-body-lightening',
    title: 'Full Body Lightening & IV Glutathione Glow',
    category: 'Clarifying & Peels',
    tagline: 'Systemic & Topical Melanin Reduction for Luminous Even Skin Tone',
    description: 'Physician-supervised intravenous antioxidant therapy combined with medical body microdermabrasion and clarifying botanical peels to systematically neutralize free radicals, suppress melanogenesis, and restore whole-body radiance.',
    image: '/assets/aesthetic/body_lightening.jpg',
    technology: 'IV Glutathione Infusion, Kojic & L-Ascorbic Acid Body Peels',
    idealFor: 'Full Body Hyperpigmentation, Stubborn Sun Tan, Uneven Tone & Neck/Underarm Darkening',
    downtime: 'Zero Downtime',
    results: 'Gradual Full-Body Lightening & Radiance over 4–6 Sessions',
    duration: '45 mins',
    features: [
      'Sterile medical-grade intravenous glutathione and vitamin C infusion',
      'Suppresses tyrosinase enzyme activity to reduce melanin production naturally',
      'Exfoliates sun-tanned outer skin on arms, legs, back, and neck',
      'Administered under direct doctor supervision with zero downtime'
    ],
    protocol: [
      'Step 1: Clinical consultation, skin tone mapping, and vital parameter check',
      'Step 2: Gentle micro-infusion of sterile master antioxidant solution',
      'Step 3: Application of targeted clarifying botanical body peel on darkened zones',
      'Step 4: Soothing antioxidant barrier hydration and sun protection advice'
    ]
  }
];

export const AESTHETIC_PILLARS = [
  {
    title: 'Doctor-Led Clinical Cosmetology',
    description: 'Every assessment and procedure is personally executed by Dr. Bharti, holding a certified Fellowship in Medical Cosmetology, ensuring profound facial anatomical knowledge and patient safety.',
    icon: 'VerifiedUser'
  },
  {
    title: '100% US-FDA Approved Products',
    description: 'We exclusively utilize genuine Allergan Botox®, Juvéderm®, and medical-grade sterile formulations with full barcode traceability and zero grey-market products.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Facial Harmony & Subtle Natural Beauty',
    description: 'Our aesthetic philosophy centers on enhancing your intrinsic elegance. We avoid artificial, "overdone," or frozen results, aiming for refreshed and youthful balance.',
    icon: 'AutoAwesome'
  },
  {
    title: 'Zero Downtime & Hospital Sterility',
    description: 'Experience clinical treatments designed for busy executives, brides, and professionals. Stringent surgical-grade sterilization ensures maximum safety and rapid recovery.',
    icon: 'HealthAndSafety'
  }
];

export const AESTHETIC_FAQS = [
  {
    question: 'Are aesthetic and cosmetology treatments safe when performed by Dr. Bharti?',
    answer: 'Absolutely. Dr. Bharti holds a specialized Fellowship in Medical Cosmetology alongside her 16+ years of surgical experience. Medical doctors possess detailed knowledge of facial vascular anatomy, cranial nerves, and dermal layers, ensuring exponentially safer outcomes compared to non-medical salons or beauticians.'
  },
  {
    question: 'Will Botox make my face look frozen or unnatural?',
    answer: 'Not at our clinic. We adhere to conservative "baby Botox" micro-dosing protocols that soften dynamic wrinkles and prevent deep etched lines while completely preserving your natural facial expressions, smiling, and eyebrow movement.'
  },
  {
    question: 'How long do HydraFacial and Carbon Laser results last?',
    answer: 'HydraFacial delivers an immediate glass-skin luminosity that typically lasts 3 to 4 weeks. With monthly maintenance, skin texture, sebum balance, and pore size improve permanently. Carbon Laser Peel gives visible pore tightening from the very first session.'
  },
  {
    question: 'Is there any downtime after Dermal Fillers or RF Microneedling?',
    answer: 'Dermal fillers have virtually zero downtime; you might experience slight pinpoint redness or mild swelling for 24–48 hours that can easily be concealed. Fractional RF Microneedling typically causes mild pinkness resembling a light sunburn for 24 hours, after which you can resume your regular routine.'
  },
  {
    question: 'How do I book an aesthetic consultation with Dr. Bharti?',
    answer: 'You can select any aesthetic procedure directly from this page to book an online appointment slot, or contact our clinic concierge via WhatsApp at +91 88087 31295 for a confidential aesthetic assessment.'
  }
];
