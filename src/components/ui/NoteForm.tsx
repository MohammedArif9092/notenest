import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { db } from '@/lib/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import toast from 'react-hot-toast';

const NoteForm = () => {

  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const handlesumbit = async() => {
    if(!note.trim()) {
      toast.error("Please enter a note");
    }else{
      setLoading(true);

    await addDoc(collection(db, "notes"), {
  content: note,
  createdAt: serverTimestamp()
});

    setNote("");
    setLoading(false);
    toast.success("Note Added Successfully");
    
  }

    }

    
  return (
    <div className='space-y-2'>
      <Input
        placeholder='Type your note here...'
        value={note}
        onChange={(e) =>setNote(e.target.value)}
        maxLength={50}/>
      <div className='flex justify-bettween text-xs text-gray-500  '>
        <span>{note.length}/50</span>

        </div>


        <Button className='w-full mt-3' onClick={handlesumbit} disabled={loading}>
          {loading ? "saving...": "Save Notes"}
        </Button>
    </div>


  )
}

export default NoteForm
