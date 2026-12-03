const ICONS = {
  copy: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-copy{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1.91px;}</style></defs><line class="cls-copy" x1="6.27" y1="13.91" x2="13.91" y2="13.91"/><line class="cls-copy" x1="6.27" y1="10.09" x2="13.91" y2="10.09"/><line class="cls-copy" x1="6.27" y1="17.73" x2="13.91" y2="17.73"/><polygon class="cls-copy" points="16.77 8.18 16.77 22.5 3.41 22.5 3.41 5.32 16.77 5.32 16.77 8.18"/><polyline class="cls-copy" points="16.77 18.68 20.59 18.68 20.59 4.36 20.59 1.5 7.23 1.5 7.23 5.32"/></svg>`,
  chevronDown:
    '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-chevronDown{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><line class="cls-chevronDown" x1="3" y1="8" x2="12" y2="18"/><line class="cls-chevronDown" x1="12" y1="18" x2="21" y2="8"/></svg>',
  chevronUp:
    '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-chevronUp{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><line class="cls-chevronUp" x1="3" y1="16" x2="12" y2="6"/><line class="cls-chevronUp" x1="12" y1="6" x2="21" y2="16"/></svg>',
  doubleChevronDown:
    '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-doubleChevronDown{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><line class="cls-doubleChevronDown" x1="3" y1="6" x2="12" y2="16"/><line class="cls-doubleChevronDown" x1="12" y1="16" x2="21" y2="6"/><line class="cls-doubleChevronDown" x1="3" y1="10" x2="12" y2="20"/><line class="cls-doubleChevronDown" x1="12" y1="20" x2="21" y2="10"/></svg>',
  doubleChevronUp:
    '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-doubleChevronUp{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><line class="cls-doubleChevronUp" x1="3" y1="18" x2="12" y2="8"/><line class="cls-doubleChevronUp" x1="12" y1="8" x2="21" y2="18"/><line class="cls-doubleChevronUp" x1="3" y1="14" x2="12" y2="4"/><line class="cls-doubleChevronUp" x1="12" y1="4" x2="21" y2="14"/></svg>',
  download:
    '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-download{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><line class="cls-download" x1="12" y1="17.72" x2="12" y2="0.5"/><polyline class="cls-download" points="4.35 10.06 12 17.72 19.65 10.06"/><polyline class="cls-download" points="19.65 18.67 19.65 22.5 4.35 22.5 4.35 18.67"/></svg>',
  filledMicrophone:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-filledMicrophone{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;} .cls-unfilled{fill:none;} .cls-microphone-fill{fill:currentColor;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><line class="cls-filledMicrophone" x1="12" y1="22.5" x2="12" y2="18.68"/><rect class="cls-microphone-fill" x="8.18" y="1.5" width="7.64" height="13.36" rx="3.7"/><path class="cls-filledMicrophone" d="M19.64,11.05h0A7.64,7.64,0,0,1,12,18.68h0a7.64,7.64,0,0,1-7.64-7.63h0"/><line class="cls-filledMicrophone" x1="9.14" y1="22.5" x2="14.86" y2="22.5"/></svg>',
  home: '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-home{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><polyline class="cls-home" points="1 12 12 2.83 23 12"/><polyline class="cls-home" points="19.33 9.25 19.33 21.17 14.75 21.17 14.75 13.83 9.25 13.83 9.25 21.17 4.67 21.17 4.67 9.25"/></svg>',
  info: `<svg width="100%" height="100%" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" xmlns:serif="http://www.serif.com/" style="fill-rule:evenodd;clip-rule:evenodd;stroke-miterlimit:10;stroke-width:1px;">
  <g transform="matrix(1.81212,0,0,1.81212,-9.74542,-9.74542)">
  <path d="M12,16.77L12,10.09L10.09,10.09" style="fill:none;fill-rule:nonzero;stroke:currentColor;stroke-width:1px;"/>
  </g>
  <g transform="matrix(1.81212,0,0,1.81212,-9.74542,-9.74542)">
  <path d="M10.09,16.77L13.91,16.77" style="fill:none;fill-rule:nonzero;stroke:currentColor;stroke-width:1px;"/>
  </g>
  <g transform="matrix(1.81212,0,0,1.81212,-9.74542,-9.74542)">s
  <path d="M11.05,7.23L12.95,7.23" style="fill:none;fill-rule:nonzero;stroke:currentColor;stroke-width:1px;"/>
  </g>
  </svg>`,
  pause:
    '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-pause{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><line class="cls-pause" x1="14.86" y1="7.23" x2="14.86" y2="16.77"/><line class="cls-pause" x1="9.14" y1="16.77" x2="9.14" y2="7.23"/></svg>',
  paperAirplane:
    '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="100%" viewBox="0 0 24 24"><defs><style>.cls-paperAirplane{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><polygon class="cls-paperAirplane" points="15 21 10.64 13.36 3 9 21 3 15 21"/><line class="cls-paperAirplane" x1="11" y1="13" x2="16" y2="8"/></svg>',
  play: '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-play{fill:currentColor;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><polygon class="cls-play" points="17.73 12 8.14 16.77 8.14 7.23 17.73 12"/></svg>',
  plus: '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-plus{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><line class="cls-plus" x1="6.27" y1="12" x2="17.73" y2="12"/><line class="cls-plus" x1="12" y1="6.27" x2="12" y2="17.73"/></svg>',
  reset:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-reset{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px}</style></defs><polyline class="cls-reset" points="23.5 20.63 17.75 20.63 17.75 14.88"/><polyline class="cls-reset" points="0.5 3.38 6.25 3.38 6.25 9.13"/><path class="cls-reset" d="M9.23,1.83A10.12,10.12,0,0,1,12,1.46a10.54,10.54,0,0,1,6.06,19.16"/><path class="cls-reset" d="M14.77,22.17a10.12,10.12,0,0,1-2.77.37A10.54,10.54,0,0,1,5.94,3.38"/></svg>',
  sliders:
    '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-sliders{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><line class="cls-sliders" x1="7.21" y1="8" x2="23.5" y2="8"/><line class="cls-sliders" x1="0.5" y1="8" x2="4.33" y2="8"/><line class="cls-sliders" x1="19.67" y1="16" x2="23.5" y2="16"/><line class="cls-sliders" x1="0.5" y1="16" x2="16.79" y2="16"/><line class="cls-sliders" x1="4.33" y1="5" x2="4.33" y2="11"/><line class="cls-sliders" x1="16.79" y1="13" x2="16.79" y2="19"/></svg>',
  trash:
    '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-trash{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><path class="cls-trash" d="M16.88,22.5H7.12a1.9,1.9,0,0,1-1.9-1.8L4.36,5.32H19.64L18.78,20.7A1.9,1.9,0,0,1,16.88,22.5Z"/><line class="cls-trash" x1="2.45" y1="5.32" x2="21.55" y2="5.32"/><path class="cls-trash" d="M10.09,1.5h3.82a1.91,1.91,0,0,1,1.91,1.91V5.32a0,0,0,0,1,0,0H8.18a0,0,0,0,1,0,0V3.41A1.91,1.91,0,0,1,10.09,1.5Z"/><line class="cls-trash" x1="12" y1="8.18" x2="12" y2="19.64"/><line class="cls-trash" x1="15.82" y1="8.18" x2="15.82" y2="19.64"/><line class="cls-trash" x1="8.18" y1="8.18" x2="8.18" y2="19.64"/></svg>',
  wrench:
    '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="100%" viewBox="0 0 24 24"><defs><style>.cls-wrench{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><path class="cls-wrench" d="M21.94,4.76,18.12,8.58l-2-.68-.68-2,3.82-3.82a5.71,5.71,0,0,0-7.93,6.81L1.5,18.68,5.32,22.5l9.81-9.81a5.71,5.71,0,0,0,6.81-7.93Z"/></svg>',
  xmark:
    '<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><style>.cls-xmark{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1px;}</style></defs><line class="cls-xmark" x1="18" y1="6" x2="6" y2="18"/><line class="cls-xmark" x1="6" y1="6" x2="18" y2="18"/></svg>',
};

export function icon(i: keyof typeof ICONS, w: string = "1px") {
  return ICONS[i]
    .replaceAll(`cls-${i}`, `cls-${crypto.randomUUID()}`)
    .replaceAll("stroke-width:1px", `stroke-width:${w}`);
}
