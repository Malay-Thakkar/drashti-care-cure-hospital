import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import SEO from '../components/SEO'
import ResponsiveImage from '../components/ResponsiveImage'

const images = [
  { src: '/images/hospital-building.jpg', alt: 'Hospital building' },
  { src: '/images/dr_chintan_thakkar.jpg', alt: 'Dr. Chintan Thakkar' },
  { src: '/images/dr_drashti_thakkar.jpg', alt: 'Dr. Drashti Thakkar' },
]

function Gallery() {
  return (
    <MainLayout>
      <SEO title="Gallery" description="Browse visuals of our hospital environment, specialists, and care spaces." path="/gallery" />
      <section className="section-padding bg-slate-50">
        <div className="section-container">
          <SectionHeading eyebrow="Gallery" title="A glimpse into our care environment and specialists." description="The gallery highlights the hospital atmosphere and the people behind your care." centered />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {images.map((image) => (
              <div key={image.src} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-soft">
                <ResponsiveImage
                  src={image.src}
                  alt={image.alt}
                  containerClassName="w-full"
                  roundedClassName="rounded-[1.75rem]"
                  aspectRatio="4 / 3"
                  imageClassName="transition duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Gallery
