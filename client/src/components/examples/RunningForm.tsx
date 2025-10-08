import RunningForm from '../RunningForm'

export default function RunningFormExample() {
  return (
    <RunningForm 
      onSubmit={(data) => console.log('Form submitted:', data)}
      isSubmitting={false}
    />
  )
}
