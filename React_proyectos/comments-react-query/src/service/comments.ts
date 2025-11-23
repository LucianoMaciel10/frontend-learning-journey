export interface Comment {
  title: string
  message: string
  preview?: boolean
}

export interface CommentWithId extends Comment {
  id: string
}

const apiKey = '$2a$10$6x.QMNIFW.OHXPEG7dutj.SVXP3opRRkZuUT9ndW8o0VYGiqXzhN2'

export const getComments = async () => {
  const response = await fetch('https://api.jsonbin.io/v3/b/67216e67e41b4d34e44afd85', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'X-Access-Key': apiKey
    }
  })

  if (!response.ok) {
    throw new Error('Failed to fetch comments.')
  }

  const json = await response.json()

  return json?.record
}

export const postComment = async (comment: Comment) => {
  const comments = await getComments()

  const id = crypto.randomUUID()
  const newComment = { ...comment, id }
  const commentsToSave = [...comments, newComment]

  const response = await fetch('https://api.jsonbin.io/v3/b/67216e67e41b4d34e44afd85', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-Access-Key': '$2a$10$T3mC53A4kR2vnHUf1F9tSeanbKbsW21qlctHyKY/dZNRiSM3vdque'
    },
    body: JSON.stringify(commentsToSave)
  })

  if (!response.ok) {
    throw new Error('Failed to post comment.')
  }

  return newComment
}