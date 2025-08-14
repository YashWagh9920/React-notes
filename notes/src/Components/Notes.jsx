import React from 'react'

const Notes = ({ notes,setNotes }) => {


  const handleDragStart = (e, id) => {
    const note = document.getElementById(id);
    const noteRect = note.getBoundingClientRect();
    const offsetX = e.clientX - noteRect.left;
    const offsetY = e.clientY - noteRect.top;
    const handleDrag = (e) => {
      note.style.left = `${e.clientX - offsetX}px`;
      note.style.top = `${e.clientY - offsetY}px`;
    }
    const handleDragEnd = () => {
      let flag = false;

      // Check overlap with all other cards
      notes.forEach((note) => {
        if (note.id !== id) {
          const noteElement = document.getElementById(note.id);
          if (noteElement) {
            const isOverlapping = checkOverlap(noteElement, id);
            if (isOverlapping) {
              flag = true;
            }
          }
        }
      });
    
      function checkOverlap(noteElement, draggedNoteId) {
        const noteRect = noteElement.getBoundingClientRect();
        const draggedNote = document.getElementById(draggedNoteId);
        if (!draggedNote) return false;
    
        const draggedNoteRect = draggedNote.getBoundingClientRect();
    
        // Check for overlap
        return (
          draggedNoteRect.left < noteRect.left + noteRect.width &&
          draggedNoteRect.left + draggedNoteRect.width > noteRect.left &&
          draggedNoteRect.top < noteRect.top + noteRect.height &&
          draggedNoteRect.top + draggedNoteRect.height > noteRect.top
        );
      }
    
      // If overlap is detected, reset the dragged card's position
      if (flag) {
        const localnotes = JSON.parse(localStorage.getItem('notes'));
        let orgx, orgy;
    
        // Find the original position from localStorage
        localnotes.forEach((note) => {
          if (note.id === id) {
            orgx = note.x;
            orgy = note.y;
          }
        });
    
        // Update the notes state
        const updatedNotes = notes.map((note) => {
          if (note.id === id) {
            return { ...note, x: orgx, y: orgy };
          }
          return note;
        });
    
        setNotes(updatedNotes);
    
        // Update the DOM immediately to reflect the change
        const draggedNote = document.getElementById(id);
        if (draggedNote) {
          draggedNote.style.left = `${orgx}px`;
          draggedNote.style.top = `${orgy}px`;
        }
      }
    
      // Remove event listeners to stop dragging
      window.removeEventListener('mousemove', handleDrag);
      window.removeEventListener('mouseup', handleDragEnd);
    }
    window.addEventListener('mousemove', handleDrag);
    window.addEventListener('mouseup', handleDragEnd);
  }
  return (
    <div>
      {notes.map((note) => (
        <div
          id={note.id}
          key={note.id}
          style={{
            position: 'absolute',
            top: `${note.y}px`,
            left: `${note.x}px`
          }}
          className='border-2 border-gray-300 p-5 select-none w-60 cursor-move bg-yellow-300'
          onMouseDown={(e) => handleDragStart(e, note.id)}
        >
          📌{note.text}
        </div>
      ))}
    </div>
  )
}

export default Notes
