import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'plotpoint';
  isRecording = false;
  mediaRecorder: MediaRecorder | null = null;
  audioChunks: BlobPart[] = [];
  audioSrc: string | null = null;
  error: string | null = null;

  async startRecording() {
    this.error = null;
    this.audioSrc = null;
    try {
      // 1. Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // 2. Initialize MediaRecorder
      this.mediaRecorder = new MediaRecorder(stream);
      this.audioChunks = [];

      this.mediaRecorder.ondataavailable = (event) => {
        this.audioChunks.push(event.data);
      };

      this.mediaRecorder.onstop = () => {
        // 3. Process the recorded data into a playable blob
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
        this.audioSrc = URL.createObjectURL(audioBlob);
        
        // Stop the underlying microphone tracks
        stream.getTracks().forEach(track => track.stop());
      };

      this.mediaRecorder.start();
      this.isRecording = true;
      console.log('Recording started');

    } catch (err) {
      console.error('Error accessing microphone:', err);
      this.error = 'Could not access the microphone. Please allow permissions.';
    }
  }

  stopRecording() {
    if (this.mediaRecorder && this.isRecording) {
      this.mediaRecorder.stop();
      this.isRecording = false;
      console.log('Recording stopped');
    }
  }
}
