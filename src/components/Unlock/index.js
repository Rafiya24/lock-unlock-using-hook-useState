// Write your code here
import {useState} from 'react'
import {MainContainer, Image, Text, Button} from './styledComponents'

const Unlock = () => {
  const [lock, setLock] = useState(false)
  const onClickUnlock = () => {
    setLock(prevState => !prevState)
  }
  console.log(lock)
  const lockImg = lock
    ? 'https://assets.ccbp.in/frontend/hooks/unlock-img.png'
    : 'https://assets.ccbp.in/frontend/hooks/lock-img.png'

  const altText = lock ? 'unlock' : 'lock'

  const text = lock ? 'Your Device is Unlocked' : 'Your Device is Locked'
  const btnText = lock ? 'Lock' : 'Unlock'
  return (
    <MainContainer>
      <Image src={lockImg} alt={altText} />
      <Text>{text}</Text>
      <Button onClick={onClickUnlock}>{btnText}</Button>
    </MainContainer>
  )
}

export default Unlock
