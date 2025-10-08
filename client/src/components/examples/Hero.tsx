import Hero from '../Hero'

export default function HeroExample() {
  return (
    <Hero 
      onCreateClick={() => console.log('Create run clicked')}
      onViewRunsClick={() => console.log('View runs clicked')}
    />
  )
}
