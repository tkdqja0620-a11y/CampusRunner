import RunningCard from '../RunningCard'

export default function RunningCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <RunningCard 
        id={1}
        location="중앙도서관 앞"
        runningTime="2024-10-15 18:00"
        currentParticipants={2}
        maxParticipants={5}
        distance="5km"
        duration="30분"
        status="모집중"
        onJoinClick={(id) => console.log('Join clicked for run:', id)}
      />
    </div>
  )
}
