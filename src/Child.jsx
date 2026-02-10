import React from 'react'

// export default function Child() {

    const Child = React.memo(({ fn }) => {
        console.log('child is rendered');
        return (
            <button onClick={fn}>
                Click
            </button>
        )
    })
// }
export default Child
