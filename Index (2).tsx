import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import PageTransition from '@/components/PageTransition';
import CarCard from '@/components/CarCard';
import { cars, brands, bodyTypes } from '@/data/cars';
import { useCarImage } from '@/hooks/useCarImage';
import heroImage from '@/assets/hero-sedan.jpg';
import heroGls from '@/assets/hero-gls.jpg';
import experienceImage from '@/assets/experience.jpg';
import interiorImage from '@/assets/interior-mbux.jpg';

const categoryShowcase = [
  { id: 'limousine', name: 'Limousines', desc: 'Timeless elegance and innovation', image: 'sedan' },
  { id: 'suv', name: 'SUV Range', desc: 'Commanding presence and versatility', image: 'suv' },
  { id: 'coupe', name: 'Coupés', desc: 'Athletic design and pure desire', image: 'coupe' },
  { id: 'electric', name: 'Electric EQ', desc: 'The future of luxury, electrified', image: 'electric', isElectric: true },
  { id: 'amg', name: 'AMG Performance', desc: 'Handcrafted power and precision', image: 'amg', isBrand: true },
  { id: 'maybach', name: 'Maybach', desc: 'The pinnacle of automotive luxury', image: 'maybach', isBrand: true },
];

const Index = () => {
  const featuredCars = [
    cars.find(c => c.id === 'gls'),
    cars.find(c => c.id === 'gle'),
    cars.find(c => c.id === 'eqs-sedan'),
    cars.find(c => c.id === 'amg-gt-coupe'),
    cars.find(c => c.id === 'maybach-s-class'),
    cars.find(c => c.id === 'g-class-electric'),
  ].filter(Boolean);

  return (
    <PageTransition>
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-screen overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img src={heroGls} alt="Luxury SUV" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        </motion.div>

        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <p className="text-sm tracking-[0.4em] uppercase text-muted-foreground mb-4">The New GLS</p>
              <h1 className="font-display text-5xl md:text-7xl text-foreground mb-4 leading-tight">
                Welcome Home.
              </h1>
              <p className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed">
                Where visionary engineering meets uncompromising luxury. Experience driving perfected across every category.
              </p>
              <div className="flex gap-4">
                <Link to="/models" className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-3.5 text-sm tracking-widest uppercase font-medium hover:bg-primary transition-colors">
                  Explore Models <ArrowRight size={16} />
                </Link>
                <Link to="/configurator" className="inline-flex items-center gap-2 border border-foreground/30 text-foreground px-8 py-3.5 text-sm tracking-widest uppercase hover:border-foreground/60 transition-colors">
                  Build Yours
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <ChevronDown size={24} className="text-muted-foreground animate-bounce" />
        </motion.div>
      </section>

      {/* Featured Stories (Mercedes-style 2-col grid) */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeaturedStory
              image={heroImage}
              subtitle="The new S-Class Saloon"
              title="The Art of Arrival."
              link="/car/s-class-sedan"
              large
            />
            <FeaturedStory
              image={experienceImage}
              subtitle="Electric Luxury"
              title="The all-new EQS."
              link="/car/eqs-sedan"
              large
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <p className="text-sm tracking-[0.4em] uppercase text-muted-foreground mb-3 text-center">Our Collection</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground text-center mb-16">Explore by Category</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryShowcase.map((cat, i) => (
              <CategoryCard key={cat.id} category={cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Models */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <p className="text-sm tracking-[0.4em] uppercase text-muted-foreground mb-3">Curated Selection</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">Featured Models</h2>
            <p className="text-muted-foreground mb-12 max-w-xl">From the iconic GLS to the groundbreaking electric G 580, discover what defines automotive excellence.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car, i) => car && <CarCard key={car.id} car={car} index={i} />)}
          </div>
          <AnimatedSection className="text-center mt-12">
            <Link to="/models" className="inline-flex items-center gap-2 border border-foreground/30 text-foreground px-8 py-3.5 text-sm tracking-widest uppercase hover:border-foreground/60 transition-colors">
              View All {cars.length} Models <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <p className="text-sm tracking-[0.4em] uppercase text-muted-foreground mb-3">The Experience</p>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-8">Driving Redefined</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>Every journey becomes an experience. From the moment you settle into hand-stitched leather seats to the instant the engine whispers to life, you understand: this is more than transportation.</p>
                <p>Our vehicles are sanctuaries of innovation — where AI-powered systems anticipate your needs, where sound is sculpted by world-class audio engineers, and where safety is absolute.</p>
              </div>
              <div className="grid grid-cols-3 gap-8 mt-12">
                {[
                  { value: '130+', label: 'Years Heritage' },
                  { value: `${cars.length}`, label: 'Models Available' },
                  { value: '50+', label: 'Countries' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl text-foreground">{stat.value}</p>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="relative">
                <img src={experienceImage} alt="Driving experience" loading="lazy" width={1920} height={1080} className="w-full rounded-sm" />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent rounded-sm" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Innovation */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm tracking-[0.4em] uppercase text-muted-foreground mb-3">Innovation</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">Technology & Craftsmanship</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Where cutting-edge technology meets centuries of artisanal tradition.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'MBUX Intelligence', desc: 'AI-powered infotainment that learns your preferences, adapts to your habits, and creates a seamless digital cockpit experience.', icon: '◆' },
              { title: 'Crafted Interiors', desc: 'Every surface touched by master artisans. Hand-stitched leather, sustainably sourced wood, precision-machined metals.', icon: '◇' },
              { title: 'Electric Future', desc: 'Our EQ lineup represents the future — zero emissions without compromise on luxury, performance, or range.', icon: '◈' },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.15}>
                <div className="p-8 bg-card rounded-sm border border-border hover:border-muted-foreground/30 transition-colors duration-500 h-full">
                  <span className="text-2xl text-gold mb-6 block">{item.icon}</span>
                  <h3 className="font-display text-xl text-foreground mb-4">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Interior CTA */}
      <section className="relative h-[70vh] overflow-hidden">
        <img src={interiorImage} alt="Luxury interior" loading="lazy" width={1280} height={720} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <AnimatedSection>
            <p className="text-sm tracking-[0.4em] uppercase text-muted-foreground mb-3">Configurator</p>
            <h2 className="font-display text-4xl md:text-6xl text-foreground mb-6">Design Your Dream</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Craft every detail to your exact specification. From exterior finish to interior appointments.</p>
            <Link to="/configurator" className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-3.5 text-sm tracking-widest uppercase font-medium hover:bg-primary transition-colors">
              Start Configuring <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
    </PageTransition>
  );
};

const FeaturedStory = ({ image, subtitle, title, link, large }: {
  image: string; subtitle: string; title: string; link: string; large?: boolean;
}) => {
  const imgSrc = image;
  return (
    <AnimatedSection>
      <Link to={link} className="group block relative overflow-hidden rounded-sm aspect-[16/9]">
        <img src={imgSrc} alt={title} loading="lazy" width={960} height={540}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <p className="text-sm text-muted-foreground mb-2">{subtitle}</p>
          <h3 className="font-display text-3xl text-foreground">{title}</h3>
        </div>
      </Link>
    </AnimatedSection>
  );
};

const CategoryCard = ({ category, index }: { category: typeof categoryShowcase[number]; index: number }) => {
  const image = useCarImage(category.image);
  const link = category.isBrand
    ? `/models?brand=${category.id}`
    : category.isElectric
      ? `/models?brand=mercedes-benz&bodyType=limousine`
      : `/models?bodyType=${category.id}`;

  return (
    <AnimatedSection delay={index * 0.1}>
      <Link to={link} className="group block relative overflow-hidden rounded-sm aspect-[4/3]">
        <img src={image} alt={category.name} loading="lazy" width={640} height={480}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="font-display text-2xl text-foreground mb-1">{category.name}</h3>
          <p className="text-sm text-muted-foreground">{category.desc}</p>
          <span className="flex items-center gap-1 mt-3 text-xs tracking-widest uppercase text-muted-foreground group-hover:text-foreground transition-colors">
            Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </AnimatedSection>
  );
};

export default Index;
