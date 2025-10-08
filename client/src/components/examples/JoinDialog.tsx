import JoinDialog from '../JoinDialog'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function JoinDialogExample() {
  const [open, setOpen] = useState(false)
  
  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Join Dialog</Button>
      <JoinDialog 
        open={open}
        onOpenChange={setOpen}
        runId={1}
        chatLink="https://open.kakao.com/example"
      />
    </div>
  )
}
