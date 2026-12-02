const preferredVoiceNames = [
  'samantha',
  'ava',
  'jenny',
  'aria',
  'google us english',
  'microsoft aria',
]

function chooseEnglishVoice(voices) {
  const englishVoices = voices.filter((voice) => voice.lang?.toLowerCase().startsWith('en'))
  if (!englishVoices.length) return null

  return englishVoices.sort((a, b) => {
    const score = (voice) => {
      const lang = voice.lang.toLowerCase()
      const name = voice.name.toLowerCase()
      const preferredIndex = preferredVoiceNames.findIndex((preferred) => name.includes(preferred))
      return (lang === 'en-us' ? 100 : 0)
        + (preferredIndex >= 0 ? 50 - preferredIndex : 0)
        + (voice.localService ? 5 : 0)
    }
    return score(b) - score(a)
  })[0]
}

export function speakText(text) {
  if (!('speechSynthesis' in window)) return false

  const speech = window.speechSynthesis
  speech.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  const voice = chooseEnglishVoice(speech.getVoices())
  if (voice) utterance.voice = voice

  utterance.lang = voice?.lang || 'en-US'
  utterance.rate = 0.92
  utterance.pitch = 1
  speech.speak(utterance)
  return true
}
