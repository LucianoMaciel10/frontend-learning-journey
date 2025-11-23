import { useState } from "react";

export function TwitterFollowCard({funcion, name, userName, initialIsFollowing}) {
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing);

    const text = isFollowing ? 'Siguiendo' : 'Seguir';
    const btnClassName = isFollowing 
        ? 'follow-btn is-following'
        : 'follow-btn';

    const handleClick = () => {
        setIsFollowing(!isFollowing);
    };

    return (
        <article className='twitter-card'>
            <header className='twitter-card-header'>
                <img 
                    className='profile-img' 
                    src={`https://unavatar.io/${userName}`} 
                    alt="profile image" />
                <div className='text'>
                    <strong className='user-name'>{name}</strong>
                    <span className='user'>{funcion(userName)}</span>
                </div>
            </header>
            <aside>
                <button className={btnClassName} onClick={handleClick}>
                    <span className="follow-btn-text">Seguir</span>
                    <span className='stop-follow'>Dejar de seguir</span>
                </button>
            </aside>
        </article>
    )
}