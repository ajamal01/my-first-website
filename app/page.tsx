import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

export default function Home() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#fff',
      padding: '2rem',
    }}>
      <h1 style={{
        fontSize: '5rem',
        fontWeight: '800',
        textAlign: 'center',
        color: '#002366',
        marginBottom: '2rem',
      }}>
        Hello Aslam
      </h1>
      <Carousel className="w-full max-w-4xl" style={{ maxHeight: '80vh' }}>
        <CarouselContent>
          <CarouselItem>
            <img src="/1.jpeg" alt="Image 1" className="w-full h-auto rounded-xl" style={{ maxHeight: '70vh', objectFit: 'cover' }} />
          </CarouselItem>
          <CarouselItem>
            <img src="/2.jpeg" alt="Image 2" className="w-full h-auto rounded-xl" style={{ maxHeight: '70vh', objectFit: 'cover' }} />
          </CarouselItem>
          <CarouselItem>
            <img src="/3.jpeg" alt="Image 3" className="w-full h-auto rounded-xl" style={{ maxHeight: '70vh', objectFit: 'cover' }} />
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </main>
  );
}
