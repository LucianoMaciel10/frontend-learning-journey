import './App.css'
import { TwitterFollowCard } from './TwitterCard'

const users = [
  {
    name:'mateo estañeri',
    userName:'estra04',
    isFollowing:true
  },
  {
    name:'edgardo gay',
    userName:'feoyputoHD',
    isFollowing:false
  }
];

export function App () {
  const formatUserName = (userName) => `@${userName}`;
  return (
    <section className='app'>
      {
        users.map(({name, isFollowing, userName}) => 
            <TwitterFollowCard 
              key={userName}
              funcion={formatUserName}
              userName={userName} 
              initialIsFollowing={isFollowing}
              name={name}/>)
      }
    </section>
  )
};