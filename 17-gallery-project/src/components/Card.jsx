import React from 'react'

const Card = (props) => {
  return (
    <div>
      <a href={props.elem.url} target="_blank">
        <div className="relative h-44 w-49 overflow-hidden rounded-xl">
          <img
            className="h-full w-full object-cover"
            src={props.elem.download_url}
            alt=""
          />

          <div className="absolute bottom-0 w-full bg-black/60 text-center">
            <h2 className="font-semibold text-sm text-white py-1">
              {props.elem.author}
            </h2>
          </div>
        </div>
      </a>
    </div>
  )
}

export default Card
