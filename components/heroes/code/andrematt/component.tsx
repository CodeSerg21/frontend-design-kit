// AndremattHeroe
// Source: https://andermatt-realestate.ch/
// Category: heroes
// Auto-extracted from production site

export function AndremattHeroe() {
  return (
  <section className="[ HeroHeader  ]" g-component="HeroHeader" g-options="null">
    <div className="[ HeroHeader__media ]">
      <section className="Video  Video-landscape-ratio-widescreen Video-portrait-ratio-portrait" g-component="Video" g-options="{"desktopRatio":"widescreen","portraitRatio":"portrait","plyr":false,"defer":false,"playInViewport":false}">
        <video muted playsinline loop autoplay crossorigin poster="https://i.vimeocdn.com/video/1908802258-6fc3915af58e2a6e9321473ff11dfa438c54bdc47d7ca08de4ef5ef60c50785f-d_1920x1080?r=pad" g-ref="landscapeVideo">
          <source g-ref="landscapeSource" type="application/x-mpegURL">
          </source>
          <source g-ref="landscapeBackupSource" type="video/mp4">
          </source>
        </video>
        <video muted playsinline loop autoplay crossorigin poster="https://i.vimeocdn.com/video/1677518289-43c95721899c1134ce2df7e21007ee54856a31e9c8e286e5060933d961f27b99-d_1920x1080?r=pad" g-ref="portraitVideo">
          <source g-ref="portraitSource" type="application/x-mpegURL">
          </source>
          <source g-ref="portraitBackupSource" type="video/mp4">
          </source>
        </video>
      </section>
    </div>
  </section>
  )
}
