// Ely Knowles, CSC102, Assignment 6.1, 23APR2026
// this function activates the sound when the play button is clicked
function playSound()
{
    document.getElementById("issSound").play();
}
// this function pauses the audio when the stop button is clicked.
function stopPlay()
{
    var sound = document.getElementById("issSound");
    sound.pause();// stops playback
}
// this function drives the volume slider according to user input/position
function changeVolume()
{
    var sound = document.getElementById("issSound");
    var volume = document.getElementById("volume").value;
    sound.volume = volume;
}