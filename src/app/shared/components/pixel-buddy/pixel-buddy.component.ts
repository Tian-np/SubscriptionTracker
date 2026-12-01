import {
  booleanAttribute,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

import {
  SubbyBreed,
  SubbyMood,
  SubbyService,
  SubbyVariant,
} from '../../../core/services/subby.service';

export type PixelBuddyMood = SubbyMood;

@Component({
  selector: 'app-pixel-buddy',
  template: `
    <div
      class="pixel-buddy-wrap"
      [class.pixel-buddy--wave]="displayMood() === 'wave'"
      [class.pixel-buddy--sad]="displayMood() === 'sad'"
      [class.pixel-buddy--excited]="displayMood() === 'excited'"
      [class.pixel-buddy--variant-success]="displayVariant() === 'success'"
      [class.pixel-buddy--variant-warning]="displayVariant() === 'warning'"
      [class.pixel-buddy--variant-danger]="displayVariant() === 'danger'"
      [class.pixel-buddy--variant-celebrate]="displayVariant() === 'celebrate'"
      [class.pixel-buddy--breed-gray]="displayBreed() === 'gray'"
      [class.pixel-buddy--breed-orange]="displayBreed() === 'orange'"
      [class.pixel-buddy--breed-ginger]="displayBreed() === 'ginger'"
      [class.pixel-buddy--breed-white]="displayBreed() === 'white'"
      [class.pixel-buddy--breed-dark]="displayBreed() === 'dark'"
      [class.pixel-buddy--breed-patch]="displayBreed() === 'patch'"
      [class.pixel-buddy--breed-cream]="displayBreed() === 'cream'"
      [class.pixel-buddy--breed-brown]="displayBreed() === 'brown'"
      [class.pixel-buddy--breed-slate]="displayBreed() === 'slate'"
      [class.pixel-buddy--breed-tabby]="displayBreed() === 'tabby'"
      [class.pixel-buddy--breed-frost]="displayBreed() === 'frost'"
      [class.pixel-buddy--breed-siamese]="displayBreed() === 'siamese'"
      [class.pixel-buddy--breed-cocoa]="displayBreed() === 'cocoa'"
      [style.--buddy-size.px]="size()"
    >
      @if (displaySpeech()) {
        <div
          class="pixel-speech"
          [class.pixel-speech--pop]="speechPop()"
          [class.pixel-speech--success]="displayVariant() === 'success'"
          [class.pixel-speech--warning]="displayVariant() === 'warning'"
          [class.pixel-speech--danger]="displayVariant() === 'danger'"
          [class.pixel-speech--celebrate]="displayVariant() === 'celebrate'"
        >
          {{ displaySpeech() }}
        </div>
      }

      <svg
        viewBox="0 0 16 13"
        xmlns="http://www.w3.org/2000/svg"
        shape-rendering="crispEdges"
        class="pixel-buddy-svg"
        aria-hidden="true"
      >
        <g class="buddy-breed buddy-breed--gray">
          <rect x="2" y="0" width="2" height="1" fill="#201840" />
          <rect x="12" y="0" width="2" height="1" fill="#201840" />
          <rect x="1" y="1" width="1" height="1" fill="#201840" />
          <rect x="2" y="1" width="2" height="1" fill="#98a0c8" />
          <rect x="4" y="1" width="1" height="1" fill="#201840" />
          <rect x="11" y="1" width="1" height="1" fill="#201840" />
          <rect x="12" y="1" width="2" height="1" fill="#98a0c8" />
          <rect x="14" y="1" width="1" height="1" fill="#201840" />
          <rect x="1" y="2" width="1" height="1" fill="#201840" />
          <rect x="2" y="2" width="2" height="1" fill="#e85058" />
          <rect x="4" y="2" width="1" height="1" fill="#98a0c8" />
          <rect x="5" y="2" width="6" height="1" fill="#201840" />
          <rect x="11" y="2" width="1" height="1" fill="#98a0c8" />
          <rect x="12" y="2" width="2" height="1" fill="#e85058" />
          <rect x="14" y="2" width="1" height="1" fill="#201840" />
          <rect x="1" y="3" width="1" height="1" fill="#201840" />
          <rect x="2" y="3" width="2" height="1" fill="#e85058" />
          <rect x="4" y="3" width="8" height="1" fill="#98a0c8" />
          <rect x="12" y="3" width="2" height="1" fill="#e85058" />
          <rect x="14" y="3" width="1" height="1" fill="#201840" />
          <rect x="1" y="4" width="1" height="1" fill="#201840" />
          <rect x="2" y="4" width="12" height="1" fill="#98a0c8" />
          <rect x="14" y="4" width="1" height="1" fill="#201840" />
          <rect x="1" y="5" width="1" height="1" fill="#201840" />
          <rect x="2" y="5" width="2" height="1" fill="#98a0c8" />
          <rect x="4" y="5" width="2" height="1" fill="#c8d0e8" />
          <rect x="6" y="5" width="4" height="1" fill="#98a0c8" />
          <rect x="10" y="5" width="2" height="1" fill="#c8d0e8" />
          <rect x="12" y="5" width="2" height="1" fill="#98a0c8" />
          <rect x="14" y="5" width="1" height="1" fill="#201840" />
          <rect x="1" y="6" width="1" height="1" fill="#201840" />
          <rect x="2" y="6" width="12" height="1" fill="#98a0c8" />
          <rect x="14" y="6" width="1" height="1" fill="#201840" />
          <rect x="0" y="7" width="2" height="1" fill="#201840" />
          <rect x="2" y="7" width="1" height="1" fill="#98a0c8" />
          <rect x="3" y="7" width="1" height="1" fill="#201840" />
          <rect x="4" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="5" y="7" width="6" height="1" fill="#98a0c8" />
          <rect x="11" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="12" y="7" width="1" height="1" fill="#201840" />
          <rect x="13" y="7" width="1" height="1" fill="#98a0c8" />
          <rect x="14" y="7" width="2" height="1" fill="#201840" />
          <rect x="0" y="8" width="2" height="1" fill="#201840" />
          <rect x="2" y="8" width="1" height="1" fill="#98a0c8" />
          <rect x="3" y="8" width="2" height="1" fill="#201840" />
          <rect x="5" y="8" width="1" height="1" fill="#98a0c8" />
          <rect x="6" y="8" width="4" height="1" fill="#c8d0e8" />
          <rect x="10" y="8" width="1" height="1" fill="#98a0c8" />
          <rect x="11" y="8" width="2" height="1" fill="#201840" />
          <rect x="13" y="8" width="1" height="1" fill="#98a0c8" />
          <rect x="14" y="8" width="2" height="1" fill="#201840" />
          <rect x="0" y="9" width="2" height="1" fill="#201840" />
          <rect x="2" y="9" width="1" height="1" fill="#98a0c8" />
          <rect x="3" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="5" y="9" width="1" height="1" fill="#98a0c8" />
          <rect x="6" y="9" width="1" height="1" fill="#c8d0e8" />
          <rect x="7" y="9" width="2" height="1" fill="#201840" />
          <rect x="9" y="9" width="1" height="1" fill="#c8d0e8" />
          <rect x="10" y="9" width="1" height="1" fill="#98a0c8" />
          <rect x="11" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="13" y="9" width="1" height="1" fill="#98a0c8" />
          <rect x="14" y="9" width="2" height="1" fill="#201840" />
          <rect x="1" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="10" width="1" height="1" fill="#7888b0" />
          <rect x="3" y="10" width="11" height="1" fill="#98a0c8" />
          <rect x="14" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="11" width="10" height="1" fill="#7888b0" />
          <rect x="13" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="12" width="10" height="1" fill="#201840" />
        </g>

        <g class="buddy-breed buddy-breed--orange">
          <rect x="2" y="0" width="2" height="1" fill="#201840" />
          <rect x="12" y="0" width="2" height="1" fill="#201840" />
          <rect x="1" y="1" width="1" height="1" fill="#201840" />
          <rect x="2" y="1" width="2" height="1" fill="#e87018" />
          <rect x="4" y="1" width="1" height="1" fill="#201840" />
          <rect x="11" y="1" width="1" height="1" fill="#201840" />
          <rect x="12" y="1" width="2" height="1" fill="#e87018" />
          <rect x="14" y="1" width="1" height="1" fill="#201840" />
          <rect x="1" y="2" width="1" height="1" fill="#201840" />
          <rect x="2" y="2" width="2" height="1" fill="#e85058" />
          <rect x="4" y="2" width="1" height="1" fill="#e87018" />
          <rect x="5" y="2" width="6" height="1" fill="#201840" />
          <rect x="11" y="2" width="1" height="1" fill="#e87018" />
          <rect x="12" y="2" width="2" height="1" fill="#e85058" />
          <rect x="14" y="2" width="1" height="1" fill="#201840" />
          <rect x="1" y="3" width="1" height="1" fill="#201840" />
          <rect x="2" y="3" width="2" height="1" fill="#e85058" />
          <rect x="4" y="3" width="2" height="1" fill="#c85818" />
          <rect x="6" y="3" width="6" height="1" fill="#e87018" />
          <rect x="12" y="3" width="2" height="1" fill="#e85058" />
          <rect x="14" y="3" width="1" height="1" fill="#201840" />
          <rect x="1" y="4" width="1" height="1" fill="#201840" />
          <rect x="2" y="4" width="1" height="1" fill="#e87018" />
          <rect x="3" y="4" width="2" height="1" fill="#a84018" />
          <rect x="5" y="4" width="2" height="1" fill="#e87018" />
          <rect x="7" y="4" width="2" height="1" fill="#a84018" />
          <rect x="9" y="4" width="2" height="1" fill="#e87018" />
          <rect x="11" y="4" width="2" height="1" fill="#a84018" />
          <rect x="13" y="4" width="1" height="1" fill="#e87018" />
          <rect x="14" y="4" width="1" height="1" fill="#201840" />
          <rect x="1" y="5" width="1" height="1" fill="#201840" />
          <rect x="2" y="5" width="1" height="1" fill="#e87018" />
          <rect x="3" y="5" width="1" height="1" fill="#a84018" />
          <rect x="4" y="5" width="8" height="1" fill="#e87018" />
          <rect x="12" y="5" width="1" height="1" fill="#a84018" />
          <rect x="13" y="5" width="1" height="1" fill="#e87018" />
          <rect x="14" y="5" width="1" height="1" fill="#201840" />
          <rect x="1" y="6" width="1" height="1" fill="#201840" />
          <rect x="2" y="6" width="12" height="1" fill="#e87018" />
          <rect x="14" y="6" width="1" height="1" fill="#201840" />
          <rect x="0" y="7" width="2" height="1" fill="#201840" />
          <rect x="2" y="7" width="1" height="1" fill="#e87018" />
          <rect x="3" y="7" width="1" height="1" fill="#201840" />
          <rect x="4" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="5" y="7" width="6" height="1" fill="#e87018" />
          <rect x="11" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="12" y="7" width="1" height="1" fill="#201840" />
          <rect x="13" y="7" width="1" height="1" fill="#e87018" />
          <rect x="14" y="7" width="2" height="1" fill="#201840" />
          <rect x="0" y="8" width="2" height="1" fill="#201840" />
          <rect x="2" y="8" width="1" height="1" fill="#e87018" />
          <rect x="3" y="8" width="2" height="1" fill="#201840" />
          <rect x="5" y="8" width="1" height="1" fill="#e87018" />
          <rect x="6" y="8" width="4" height="1" fill="#f0c848" />
          <rect x="10" y="8" width="1" height="1" fill="#e87018" />
          <rect x="11" y="8" width="2" height="1" fill="#201840" />
          <rect x="13" y="8" width="1" height="1" fill="#e87018" />
          <rect x="14" y="8" width="2" height="1" fill="#201840" />
          <rect x="0" y="9" width="2" height="1" fill="#201840" />
          <rect x="2" y="9" width="1" height="1" fill="#e87018" />
          <rect x="3" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="5" y="9" width="1" height="1" fill="#e87018" />
          <rect x="6" y="9" width="1" height="1" fill="#f0c848" />
          <rect x="7" y="9" width="2" height="1" fill="#201840" />
          <rect x="9" y="9" width="1" height="1" fill="#f0c848" />
          <rect x="10" y="9" width="1" height="1" fill="#e87018" />
          <rect x="11" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="13" y="9" width="1" height="1" fill="#e87018" />
          <rect x="14" y="9" width="2" height="1" fill="#201840" />
          <rect x="1" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="10" width="12" height="1" fill="#e87018" />
          <rect x="14" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="11" width="10" height="1" fill="#a84018" />
          <rect x="13" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="12" width="10" height="1" fill="#201840" />
        </g>

        <g class="buddy-breed buddy-breed--ginger">
          <rect x="2" y="0" width="2" height="1" fill="#201840" />
          <rect x="12" y="0" width="2" height="1" fill="#201840" />
          <rect x="1" y="1" width="1" height="1" fill="#201840" />
          <rect x="2" y="1" width="2" height="1" fill="#e8b048" />
          <rect x="4" y="1" width="1" height="1" fill="#201840" />
          <rect x="11" y="1" width="1" height="1" fill="#201840" />
          <rect x="12" y="1" width="2" height="1" fill="#e8b048" />
          <rect x="14" y="1" width="1" height="1" fill="#201840" />
          <rect x="1" y="2" width="1" height="1" fill="#201840" />
          <rect x="2" y="2" width="2" height="1" fill="#e85058" />
          <rect x="4" y="2" width="1" height="1" fill="#e8b048" />
          <rect x="5" y="2" width="6" height="1" fill="#201840" />
          <rect x="11" y="2" width="1" height="1" fill="#e8b048" />
          <rect x="12" y="2" width="2" height="1" fill="#e85058" />
          <rect x="14" y="2" width="1" height="1" fill="#201840" />
          <rect x="1" y="3" width="1" height="1" fill="#201840" />
          <rect x="2" y="3" width="2" height="1" fill="#e85058" />
          <rect x="4" y="3" width="3" height="1" fill="#e8b048" />
          <rect x="7" y="3" width="2" height="1" fill="#f8d0a8" />
          <rect x="9" y="3" width="3" height="1" fill="#e8b048" />
          <rect x="12" y="3" width="2" height="1" fill="#e85058" />
          <rect x="14" y="3" width="1" height="1" fill="#201840" />
          <rect x="1" y="4" width="1" height="1" fill="#201840" />
          <rect x="2" y="4" width="1" height="1" fill="#e8b048" />
          <rect x="3" y="4" width="2" height="1" fill="#e08828" />
          <rect x="5" y="4" width="2" height="1" fill="#e8b048" />
          <rect x="7" y="4" width="2" height="1" fill="#f8d0a8" />
          <rect x="9" y="4" width="2" height="1" fill="#e8b048" />
          <rect x="11" y="4" width="2" height="1" fill="#e08828" />
          <rect x="13" y="4" width="1" height="1" fill="#e8b048" />
          <rect x="14" y="4" width="1" height="1" fill="#201840" />
          <rect x="1" y="5" width="1" height="1" fill="#201840" />
          <rect x="2" y="5" width="1" height="1" fill="#e8b048" />
          <rect x="3" y="5" width="1" height="1" fill="#e08828" />
          <rect x="4" y="5" width="3" height="1" fill="#e8b048" />
          <rect x="7" y="5" width="2" height="1" fill="#f8d0a8" />
          <rect x="9" y="5" width="3" height="1" fill="#e8b048" />
          <rect x="12" y="5" width="1" height="1" fill="#e08828" />
          <rect x="13" y="5" width="1" height="1" fill="#e8b048" />
          <rect x="14" y="5" width="1" height="1" fill="#201840" />
          <rect x="1" y="6" width="1" height="1" fill="#201840" />
          <rect x="2" y="6" width="5" height="1" fill="#e8b048" />
          <rect x="7" y="6" width="2" height="1" fill="#f8d0a8" />
          <rect x="9" y="6" width="5" height="1" fill="#e8b048" />
          <rect x="14" y="6" width="1" height="1" fill="#201840" />
          <rect x="0" y="7" width="2" height="1" fill="#201840" />
          <rect x="2" y="7" width="1" height="1" fill="#e8b048" />
          <rect x="3" y="7" width="1" height="1" fill="#201840" />
          <rect x="4" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="5" y="7" width="2" height="1" fill="#e8b048" />
          <rect x="7" y="7" width="2" height="1" fill="#f8d0a8" />
          <rect x="9" y="7" width="2" height="1" fill="#e8b048" />
          <rect x="11" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="12" y="7" width="1" height="1" fill="#201840" />
          <rect x="13" y="7" width="1" height="1" fill="#e8b048" />
          <rect x="14" y="7" width="2" height="1" fill="#201840" />
          <rect x="0" y="8" width="2" height="1" fill="#201840" />
          <rect x="2" y="8" width="1" height="1" fill="#e8b048" />
          <rect x="3" y="8" width="2" height="1" fill="#201840" />
          <rect x="5" y="8" width="2" height="1" fill="#e8b048" />
          <rect x="7" y="8" width="2" height="1" fill="#f8d0a8" />
          <rect x="9" y="8" width="2" height="1" fill="#e8b048" />
          <rect x="11" y="8" width="2" height="1" fill="#201840" />
          <rect x="13" y="8" width="1" height="1" fill="#e8b048" />
          <rect x="14" y="8" width="2" height="1" fill="#201840" />
          <rect x="0" y="9" width="2" height="1" fill="#201840" />
          <rect x="2" y="9" width="1" height="1" fill="#f8d0a8" />
          <rect x="3" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="5" y="9" width="2" height="1" fill="#f8d0a8" />
          <rect x="7" y="9" width="2" height="1" fill="#201840" />
          <rect x="9" y="9" width="2" height="1" fill="#f8d0a8" />
          <rect x="11" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="13" y="9" width="1" height="1" fill="#f8d0a8" />
          <rect x="14" y="9" width="2" height="1" fill="#201840" />
          <rect x="1" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="10" width="12" height="1" fill="#f8d0a8" />
          <rect x="14" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="11" width="10" height="1" fill="#f8d0a8" />
          <rect x="13" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="12" width="10" height="1" fill="#201840" />
        </g>

        <g class="buddy-breed buddy-breed--white">
          <rect x="2" y="0" width="2" height="1" fill="#201840" />
          <rect x="12" y="0" width="2" height="1" fill="#201840" />
          <rect x="1" y="1" width="1" height="1" fill="#201840" />
          <rect x="2" y="1" width="2" height="1" fill="#f8f8f8" />
          <rect x="4" y="1" width="1" height="1" fill="#201840" />
          <rect x="11" y="1" width="1" height="1" fill="#201840" />
          <rect x="12" y="1" width="2" height="1" fill="#f8f8f8" />
          <rect x="14" y="1" width="1" height="1" fill="#201840" />
          <rect x="1" y="2" width="1" height="1" fill="#201840" />
          <rect x="2" y="2" width="2" height="1" fill="#e85058" />
          <rect x="4" y="2" width="1" height="1" fill="#f8f8f8" />
          <rect x="5" y="2" width="6" height="1" fill="#201840" />
          <rect x="11" y="2" width="1" height="1" fill="#f8f8f8" />
          <rect x="12" y="2" width="2" height="1" fill="#e85058" />
          <rect x="14" y="2" width="1" height="1" fill="#201840" />
          <rect x="1" y="3" width="1" height="1" fill="#201840" />
          <rect x="2" y="3" width="2" height="1" fill="#e85058" />
          <rect x="4" y="3" width="1" height="1" fill="#f8f8f8" />
          <rect x="5" y="3" width="1" height="1" fill="#d8e8f0" />
          <rect x="6" y="3" width="4" height="1" fill="#f8f8f8" />
          <rect x="10" y="3" width="1" height="1" fill="#d8e8f0" />
          <rect x="11" y="3" width="1" height="1" fill="#f8f8f8" />
          <rect x="12" y="3" width="2" height="1" fill="#e85058" />
          <rect x="14" y="3" width="1" height="1" fill="#201840" />
          <rect x="1" y="4" width="1" height="1" fill="#201840" />
          <rect x="2" y="4" width="2" height="1" fill="#f8f8f8" />
          <rect x="4" y="4" width="1" height="1" fill="#d8e8f0" />
          <rect x="5" y="4" width="2" height="1" fill="#f8f8f8" />
          <rect x="7" y="4" width="2" height="1" fill="#d8e8f0" />
          <rect x="9" y="4" width="2" height="1" fill="#f8f8f8" />
          <rect x="11" y="4" width="1" height="1" fill="#d8e8f0" />
          <rect x="12" y="4" width="2" height="1" fill="#f8f8f8" />
          <rect x="14" y="4" width="1" height="1" fill="#201840" />
          <rect x="1" y="5" width="1" height="1" fill="#201840" />
          <rect x="2" y="5" width="5" height="1" fill="#f8f8f8" />
          <rect x="7" y="5" width="2" height="1" fill="#d8e8f0" />
          <rect x="9" y="5" width="5" height="1" fill="#f8f8f8" />
          <rect x="14" y="5" width="1" height="1" fill="#201840" />
          <rect x="1" y="6" width="1" height="1" fill="#201840" />
          <rect x="2" y="6" width="12" height="1" fill="#f8f8f8" />
          <rect x="14" y="6" width="1" height="1" fill="#201840" />
          <rect x="0" y="7" width="2" height="1" fill="#201840" />
          <rect x="2" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="3" y="7" width="1" height="1" fill="#201840" />
          <rect x="4" y="7" width="8" height="1" fill="#f8f8f8" />
          <rect x="12" y="7" width="1" height="1" fill="#201840" />
          <rect x="13" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="14" y="7" width="2" height="1" fill="#201840" />
          <rect x="0" y="8" width="2" height="1" fill="#201840" />
          <rect x="2" y="8" width="1" height="1" fill="#f8f8f8" />
          <rect x="3" y="8" width="2" height="1" fill="#201840" />
          <rect x="5" y="8" width="6" height="1" fill="#f8f8f8" />
          <rect x="11" y="8" width="2" height="1" fill="#201840" />
          <rect x="13" y="8" width="1" height="1" fill="#f8f8f8" />
          <rect x="14" y="8" width="2" height="1" fill="#201840" />
          <rect x="0" y="9" width="2" height="1" fill="#201840" />
          <rect x="2" y="9" width="1" height="1" fill="#f8f8f8" />
          <rect x="3" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="5" y="9" width="2" height="1" fill="#f8f8f8" />
          <rect x="7" y="9" width="2" height="1" fill="#201840" />
          <rect x="9" y="9" width="2" height="1" fill="#f8f8f8" />
          <rect x="11" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="13" y="9" width="1" height="1" fill="#f8f8f8" />
          <rect x="14" y="9" width="2" height="1" fill="#201840" />
          <rect x="1" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="10" width="12" height="1" fill="#f8f8f8" />
          <rect x="14" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="11" width="10" height="1" fill="#e0e8f0" />
          <rect x="13" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="12" width="10" height="1" fill="#201840" />
        </g>

        <g class="buddy-breed buddy-breed--dark">
          <rect x="2" y="0" width="2" height="1" fill="#201840" />
          <rect x="12" y="0" width="2" height="1" fill="#201840" />
          <rect x="1" y="1" width="1" height="1" fill="#201840" />
          <rect x="2" y="1" width="2" height="1" fill="#585888" />
          <rect x="4" y="1" width="1" height="1" fill="#201840" />
          <rect x="11" y="1" width="1" height="1" fill="#201840" />
          <rect x="12" y="1" width="2" height="1" fill="#585888" />
          <rect x="14" y="1" width="1" height="1" fill="#201840" />
          <rect x="1" y="2" width="1" height="1" fill="#201840" />
          <rect x="2" y="2" width="2" height="1" fill="#e85058" />
          <rect x="4" y="2" width="1" height="1" fill="#585888" />
          <rect x="5" y="2" width="6" height="1" fill="#201840" />
          <rect x="11" y="2" width="1" height="1" fill="#585888" />
          <rect x="12" y="2" width="2" height="1" fill="#e85058" />
          <rect x="14" y="2" width="1" height="1" fill="#201840" />
          <rect x="1" y="3" width="1" height="1" fill="#201840" />
          <rect x="2" y="3" width="2" height="1" fill="#e85058" />
          <rect x="4" y="3" width="8" height="1" fill="#585888" />
          <rect x="12" y="3" width="2" height="1" fill="#e85058" />
          <rect x="14" y="3" width="1" height="1" fill="#201840" />
          <rect x="1" y="4" width="1" height="1" fill="#201840" />
          <rect x="2" y="4" width="1" height="1" fill="#404870" />
          <rect x="3" y="4" width="11" height="1" fill="#585888" />
          <rect x="14" y="4" width="1" height="1" fill="#201840" />
          <rect x="1" y="5" width="1" height="1" fill="#201840" />
          <rect x="2" y="5" width="1" height="1" fill="#404870" />
          <rect x="3" y="5" width="1" height="1" fill="#585888" />
          <rect x="4" y="5" width="2" height="1" fill="#8890b8" />
          <rect x="6" y="5" width="4" height="1" fill="#585888" />
          <rect x="10" y="5" width="2" height="1" fill="#8890b8" />
          <rect x="12" y="5" width="2" height="1" fill="#585888" />
          <rect x="14" y="5" width="1" height="1" fill="#201840" />
          <rect x="1" y="6" width="1" height="1" fill="#201840" />
          <rect x="2" y="6" width="1" height="1" fill="#404870" />
          <rect x="3" y="6" width="11" height="1" fill="#585888" />
          <rect x="14" y="6" width="1" height="1" fill="#201840" />
          <rect x="0" y="7" width="2" height="1" fill="#201840" />
          <rect x="2" y="7" width="1" height="1" fill="#585888" />
          <rect x="3" y="7" width="1" height="1" fill="#201840" />
          <rect x="4" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="5" y="7" width="6" height="1" fill="#585888" />
          <rect x="11" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="12" y="7" width="1" height="1" fill="#201840" />
          <rect x="13" y="7" width="1" height="1" fill="#585888" />
          <rect x="14" y="7" width="2" height="1" fill="#201840" />
          <rect x="0" y="8" width="2" height="1" fill="#201840" />
          <rect x="2" y="8" width="1" height="1" fill="#585888" />
          <rect x="3" y="8" width="2" height="1" fill="#201840" />
          <rect x="5" y="8" width="6" height="1" fill="#585888" />
          <rect x="11" y="8" width="2" height="1" fill="#201840" />
          <rect x="13" y="8" width="1" height="1" fill="#585888" />
          <rect x="14" y="8" width="2" height="1" fill="#201840" />
          <rect x="0" y="9" width="2" height="1" fill="#201840" />
          <rect x="2" y="9" width="1" height="1" fill="#585888" />
          <rect x="3" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="5" y="9" width="2" height="1" fill="#585888" />
          <rect x="7" y="9" width="2" height="1" fill="#201840" />
          <rect x="9" y="9" width="2" height="1" fill="#585888" />
          <rect x="11" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="13" y="9" width="1" height="1" fill="#585888" />
          <rect x="14" y="9" width="2" height="1" fill="#201840" />
          <rect x="1" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="10" width="12" height="1" fill="#505078" />
          <rect x="14" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="11" width="10" height="1" fill="#404870" />
          <rect x="13" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="12" width="10" height="1" fill="#201840" />
        </g>

        <g class="buddy-breed buddy-breed--patch">
          <rect x="2" y="0" width="2" height="1" fill="#201840" />
          <rect x="12" y="0" width="2" height="1" fill="#201840" />
          <rect x="1" y="1" width="1" height="1" fill="#201840" />
          <rect x="2" y="1" width="2" height="1" fill="#d8e8f0" />
          <rect x="4" y="1" width="1" height="1" fill="#201840" />
          <rect x="11" y="1" width="1" height="1" fill="#201840" />
          <rect x="12" y="1" width="2" height="1" fill="#d8e8f0" />
          <rect x="14" y="1" width="1" height="1" fill="#201840" />
          <rect x="1" y="2" width="1" height="1" fill="#201840" />
          <rect x="2" y="2" width="2" height="1" fill="#e85058" />
          <rect x="4" y="2" width="1" height="1" fill="#d8e8f0" />
          <rect x="5" y="2" width="6" height="1" fill="#201840" />
          <rect x="11" y="2" width="1" height="1" fill="#6870a8" />
          <rect x="12" y="2" width="2" height="1" fill="#e85058" />
          <rect x="14" y="2" width="1" height="1" fill="#201840" />
          <rect x="1" y="3" width="1" height="1" fill="#201840" />
          <rect x="2" y="3" width="2" height="1" fill="#e85058" />
          <rect x="4" y="3" width="4" height="1" fill="#d8e8f0" />
          <rect x="8" y="3" width="4" height="1" fill="#6870a8" />
          <rect x="12" y="3" width="2" height="1" fill="#e85058" />
          <rect x="14" y="3" width="1" height="1" fill="#201840" />
          <rect x="1" y="4" width="1" height="1" fill="#201840" />
          <rect x="2" y="4" width="6" height="1" fill="#d8e8f0" />
          <rect x="8" y="4" width="6" height="1" fill="#6870a8" />
          <rect x="14" y="4" width="1" height="1" fill="#201840" />
          <rect x="1" y="5" width="1" height="1" fill="#201840" />
          <rect x="2" y="5" width="6" height="1" fill="#d8e8f0" />
          <rect x="8" y="5" width="6" height="1" fill="#6870a8" />
          <rect x="14" y="5" width="1" height="1" fill="#201840" />
          <rect x="1" y="6" width="1" height="1" fill="#201840" />
          <rect x="2" y="6" width="6" height="1" fill="#d8e8f0" />
          <rect x="8" y="6" width="6" height="1" fill="#6870a8" />
          <rect x="14" y="6" width="1" height="1" fill="#201840" />
          <rect x="0" y="7" width="2" height="1" fill="#201840" />
          <rect x="2" y="7" width="1" height="1" fill="#d8e8f0" />
          <rect x="3" y="7" width="1" height="1" fill="#201840" />
          <rect x="4" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="5" y="7" width="3" height="1" fill="#d8e8f0" />
          <rect x="8" y="7" width="3" height="1" fill="#6870a8" />
          <rect x="11" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="12" y="7" width="1" height="1" fill="#201840" />
          <rect x="13" y="7" width="1" height="1" fill="#6870a8" />
          <rect x="14" y="7" width="2" height="1" fill="#201840" />
          <rect x="0" y="8" width="2" height="1" fill="#201840" />
          <rect x="2" y="8" width="1" height="1" fill="#d8e8f0" />
          <rect x="3" y="8" width="2" height="1" fill="#201840" />
          <rect x="5" y="8" width="3" height="1" fill="#d8e8f0" />
          <rect x="8" y="8" width="3" height="1" fill="#6870a8" />
          <rect x="11" y="8" width="2" height="1" fill="#201840" />
          <rect x="13" y="8" width="1" height="1" fill="#6870a8" />
          <rect x="14" y="8" width="2" height="1" fill="#201840" />
          <rect x="0" y="9" width="2" height="1" fill="#201840" />
          <rect x="2" y="9" width="1" height="1" fill="#d8e8f0" />
          <rect x="3" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="5" y="9" width="2" height="1" fill="#d8e8f0" />
          <rect x="7" y="9" width="2" height="1" fill="#201840" />
          <rect x="9" y="9" width="2" height="1" fill="#d8e8f0" />
          <rect x="11" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="13" y="9" width="1" height="1" fill="#d8e8f0" />
          <rect x="14" y="9" width="2" height="1" fill="#201840" />
          <rect x="1" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="10" width="5" height="1" fill="#a0b0d0" />
          <rect x="7" y="10" width="1" height="1" fill="#d8e8f0" />
          <rect x="8" y="10" width="6" height="1" fill="#6870a8" />
          <rect x="14" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="11" width="5" height="1" fill="#a0b0d0" />
          <rect x="8" y="11" width="1" height="1" fill="#d8e8f0" />
          <rect x="9" y="11" width="4" height="1" fill="#6870a8" />
          <rect x="13" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="12" width="10" height="1" fill="#201840" />
        </g>

        <g class="buddy-breed buddy-breed--cream">
          <rect x="2" y="0" width="2" height="1" fill="#201840" />
          <rect x="12" y="0" width="2" height="1" fill="#201840" />
          <rect x="1" y="1" width="1" height="1" fill="#201840" />
          <rect x="2" y="1" width="2" height="1" fill="#f0c8a0" />
          <rect x="4" y="1" width="1" height="1" fill="#201840" />
          <rect x="11" y="1" width="1" height="1" fill="#201840" />
          <rect x="12" y="1" width="2" height="1" fill="#f0c8a0" />
          <rect x="14" y="1" width="1" height="1" fill="#201840" />
          <rect x="1" y="2" width="1" height="1" fill="#201840" />
          <rect x="2" y="2" width="2" height="1" fill="#e85058" />
          <rect x="4" y="2" width="1" height="1" fill="#f0c8a0" />
          <rect x="5" y="2" width="6" height="1" fill="#201840" />
          <rect x="11" y="2" width="1" height="1" fill="#f0c8a0" />
          <rect x="12" y="2" width="2" height="1" fill="#e85058" />
          <rect x="14" y="2" width="1" height="1" fill="#201840" />
          <rect x="1" y="3" width="1" height="1" fill="#201840" />
          <rect x="2" y="3" width="2" height="1" fill="#e85058" />
          <rect x="4" y="3" width="8" height="1" fill="#f0c8a0" />
          <rect x="12" y="3" width="2" height="1" fill="#e85058" />
          <rect x="14" y="3" width="1" height="1" fill="#201840" />
          <rect x="1" y="4" width="1" height="1" fill="#201840" />
          <rect x="2" y="4" width="1" height="1" fill="#f0c8a0" />
          <rect x="3" y="4" width="3" height="1" fill="#e8b888" />
          <rect x="6" y="4" width="4" height="1" fill="#f0c8a0" />
          <rect x="10" y="4" width="3" height="1" fill="#e8b888" />
          <rect x="13" y="4" width="1" height="1" fill="#f0c8a0" />
          <rect x="14" y="4" width="1" height="1" fill="#201840" />
          <rect x="1" y="5" width="1" height="1" fill="#201840" />
          <rect x="2" y="5" width="12" height="1" fill="#f0c8a0" />
          <rect x="14" y="5" width="1" height="1" fill="#201840" />
          <rect x="1" y="6" width="1" height="1" fill="#201840" />
          <rect x="2" y="6" width="12" height="1" fill="#f0c8a0" />
          <rect x="14" y="6" width="1" height="1" fill="#201840" />
          <rect x="0" y="7" width="2" height="1" fill="#201840" />
          <rect x="2" y="7" width="1" height="1" fill="#f0c8a0" />
          <rect x="3" y="7" width="1" height="1" fill="#201840" />
          <rect x="4" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="5" y="7" width="6" height="1" fill="#f0c8a0" />
          <rect x="11" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="12" y="7" width="1" height="1" fill="#201840" />
          <rect x="13" y="7" width="1" height="1" fill="#f0c8a0" />
          <rect x="14" y="7" width="2" height="1" fill="#201840" />
          <rect x="0" y="8" width="2" height="1" fill="#201840" />
          <rect x="2" y="8" width="1" height="1" fill="#f0c8a0" />
          <rect x="3" y="8" width="2" height="1" fill="#201840" />
          <rect x="5" y="8" width="6" height="1" fill="#884838" />
          <rect x="11" y="8" width="2" height="1" fill="#201840" />
          <rect x="13" y="8" width="1" height="1" fill="#f0c8a0" />
          <rect x="14" y="8" width="2" height="1" fill="#201840" />
          <rect x="0" y="9" width="2" height="1" fill="#201840" />
          <rect x="2" y="9" width="1" height="1" fill="#f0c8a0" />
          <rect x="3" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="5" y="9" width="1" height="1" fill="#f0c8a0" />
          <rect x="6" y="9" width="1" height="1" fill="#884838" />
          <rect x="7" y="9" width="2" height="1" fill="#201840" />
          <rect x="9" y="9" width="1" height="1" fill="#884838" />
          <rect x="10" y="9" width="1" height="1" fill="#f0c8a0" />
          <rect x="11" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="13" y="9" width="1" height="1" fill="#f0c8a0" />
          <rect x="14" y="9" width="2" height="1" fill="#201840" />
          <rect x="1" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="10" width="5" height="1" fill="#f0c8a0" />
          <rect x="7" y="10" width="2" height="1" fill="#884838" />
          <rect x="9" y="10" width="5" height="1" fill="#f0c8a0" />
          <rect x="14" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="11" width="10" height="1" fill="#e0b080" />
          <rect x="13" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="12" width="10" height="1" fill="#201840" />
        </g>

        <g class="buddy-breed buddy-breed--brown">
          <rect x="2" y="0" width="2" height="1" fill="#201840" />
          <rect x="12" y="0" width="2" height="1" fill="#201840" />
          <rect x="1" y="1" width="1" height="1" fill="#201840" />
          <rect x="2" y="1" width="2" height="1" fill="#884040" />
          <rect x="4" y="1" width="1" height="1" fill="#201840" />
          <rect x="11" y="1" width="1" height="1" fill="#201840" />
          <rect x="12" y="1" width="2" height="1" fill="#884040" />
          <rect x="14" y="1" width="1" height="1" fill="#201840" />
          <rect x="1" y="2" width="1" height="1" fill="#201840" />
          <rect x="2" y="2" width="2" height="1" fill="#e85058" />
          <rect x="4" y="2" width="1" height="1" fill="#884040" />
          <rect x="5" y="2" width="6" height="1" fill="#201840" />
          <rect x="11" y="2" width="1" height="1" fill="#884040" />
          <rect x="12" y="2" width="2" height="1" fill="#e85058" />
          <rect x="14" y="2" width="1" height="1" fill="#201840" />
          <rect x="1" y="3" width="1" height="1" fill="#201840" />
          <rect x="2" y="3" width="2" height="1" fill="#e85058" />
          <rect x="4" y="3" width="2" height="1" fill="#783838" />
          <rect x="6" y="3" width="6" height="1" fill="#884040" />
          <rect x="12" y="3" width="2" height="1" fill="#e85058" />
          <rect x="14" y="3" width="1" height="1" fill="#201840" />
          <rect x="1" y="4" width="1" height="1" fill="#201840" />
          <rect x="2" y="4" width="2" height="1" fill="#884040" />
          <rect x="4" y="4" width="2" height="1" fill="#a85050" />
          <rect x="6" y="4" width="4" height="1" fill="#884040" />
          <rect x="10" y="4" width="2" height="1" fill="#a85050" />
          <rect x="12" y="4" width="2" height="1" fill="#884040" />
          <rect x="14" y="4" width="1" height="1" fill="#201840" />
          <rect x="1" y="5" width="1" height="1" fill="#201840" />
          <rect x="2" y="5" width="1" height="1" fill="#884040" />
          <rect x="3" y="5" width="2" height="1" fill="#a85050" />
          <rect x="5" y="5" width="6" height="1" fill="#884040" />
          <rect x="11" y="5" width="2" height="1" fill="#a85050" />
          <rect x="13" y="5" width="1" height="1" fill="#884040" />
          <rect x="14" y="5" width="1" height="1" fill="#201840" />
          <rect x="1" y="6" width="1" height="1" fill="#201840" />
          <rect x="2" y="6" width="12" height="1" fill="#884040" />
          <rect x="14" y="6" width="1" height="1" fill="#201840" />
          <rect x="0" y="7" width="2" height="1" fill="#201840" />
          <rect x="2" y="7" width="1" height="1" fill="#884040" />
          <rect x="3" y="7" width="1" height="1" fill="#201840" />
          <rect x="4" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="5" y="7" width="6" height="1" fill="#884040" />
          <rect x="11" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="12" y="7" width="1" height="1" fill="#201840" />
          <rect x="13" y="7" width="1" height="1" fill="#884040" />
          <rect x="14" y="7" width="2" height="1" fill="#201840" />
          <rect x="0" y="8" width="2" height="1" fill="#201840" />
          <rect x="2" y="8" width="1" height="1" fill="#884040" />
          <rect x="3" y="8" width="2" height="1" fill="#201840" />
          <rect x="5" y="8" width="6" height="1" fill="#884040" />
          <rect x="11" y="8" width="2" height="1" fill="#201840" />
          <rect x="13" y="8" width="1" height="1" fill="#884040" />
          <rect x="14" y="8" width="2" height="1" fill="#201840" />
          <rect x="0" y="9" width="2" height="1" fill="#201840" />
          <rect x="2" y="9" width="1" height="1" fill="#884040" />
          <rect x="3" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="5" y="9" width="2" height="1" fill="#884040" />
          <rect x="7" y="9" width="2" height="1" fill="#201840" />
          <rect x="9" y="9" width="2" height="1" fill="#884040" />
          <rect x="11" y="9" width="2" height="1" fill="#f0a0b0" />
          <rect x="13" y="9" width="1" height="1" fill="#884040" />
          <rect x="14" y="9" width="2" height="1" fill="#201840" />
          <rect x="1" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="10" width="12" height="1" fill="#783838" />
          <rect x="14" y="10" width="1" height="1" fill="#201840" />
          <rect x="2" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="11" width="10" height="1" fill="#682828" />
          <rect x="13" y="11" width="1" height="1" fill="#201840" />
          <rect x="3" y="12" width="10" height="1" fill="#201840" />
        </g>

        <g class="buddy-breed buddy-breed--slate">
          <rect x="1" y="0" width="4" height="1" fill="#201830" />
          <rect x="11" y="0" width="4" height="1" fill="#201830" />
          <rect x="1" y="1" width="2" height="1" fill="#201830" />
          <rect x="3" y="1" width="1" height="1" fill="#383860" />
          <rect x="4" y="1" width="2" height="1" fill="#201830" />
          <rect x="10" y="1" width="2" height="1" fill="#201830" />
          <rect x="12" y="1" width="1" height="1" fill="#383860" />
          <rect x="13" y="1" width="2" height="1" fill="#201830" />
          <rect x="15" y="1" width="1" height="1" fill="#282840" />
          <rect x="1" y="2" width="1" height="1" fill="#201830" />
          <rect x="2" y="2" width="1" height="1" fill="#e85860" />
          <rect x="3" y="2" width="1" height="1" fill="#606090" />
          <rect x="4" y="2" width="1" height="1" fill="#383860" />
          <rect x="5" y="2" width="6" height="1" fill="#201830" />
          <rect x="11" y="2" width="1" height="1" fill="#383860" />
          <rect x="12" y="2" width="1" height="1" fill="#606090" />
          <rect x="13" y="2" width="1" height="1" fill="#e85860" />
          <rect x="14" y="2" width="1" height="1" fill="#201830" />
          <rect x="15" y="2" width="1" height="1" fill="#282840" />
          <rect x="1" y="3" width="1" height="1" fill="#201830" />
          <rect x="2" y="3" width="1" height="1" fill="#c83850" />
          <rect x="3" y="3" width="1" height="1" fill="#e85860" />
          <rect x="4" y="3" width="1" height="1" fill="#606090" />
          <rect x="5" y="3" width="1" height="1" fill="#383860" />
          <rect x="6" y="3" width="4" height="1" fill="#201830" />
          <rect x="10" y="3" width="1" height="1" fill="#383860" />
          <rect x="11" y="3" width="1" height="1" fill="#606090" />
          <rect x="12" y="3" width="1" height="1" fill="#e85860" />
          <rect x="13" y="3" width="1" height="1" fill="#c83850" />
          <rect x="14" y="3" width="1" height="1" fill="#201830" />
          <rect x="15" y="3" width="1" height="1" fill="#282840" />
          <rect x="1" y="4" width="1" height="1" fill="#201830" />
          <rect x="2" y="4" width="1" height="1" fill="#c83850" />
          <rect x="3" y="4" width="1" height="1" fill="#e85860" />
          <rect x="4" y="4" width="1" height="1" fill="#383860" />
          <rect x="5" y="4" width="6" height="1" fill="#606090" />
          <rect x="11" y="4" width="1" height="1" fill="#383860" />
          <rect x="12" y="4" width="1" height="1" fill="#e85860" />
          <rect x="13" y="4" width="1" height="1" fill="#c83850" />
          <rect x="14" y="4" width="1" height="1" fill="#201830" />
          <rect x="15" y="4" width="1" height="1" fill="#282840" />
          <rect x="1" y="5" width="2" height="1" fill="#201830" />
          <rect x="3" y="5" width="1" height="1" fill="#383860" />
          <rect x="4" y="5" width="1" height="1" fill="#98a8c8" />
          <rect x="5" y="5" width="6" height="1" fill="#606090" />
          <rect x="11" y="5" width="1" height="1" fill="#98a8c8" />
          <rect x="12" y="5" width="1" height="1" fill="#383860" />
          <rect x="13" y="5" width="2" height="1" fill="#201830" />
          <rect x="1" y="6" width="1" height="1" fill="#201830" />
          <rect x="2" y="6" width="1" height="1" fill="#383860" />
          <rect x="3" y="6" width="10" height="1" fill="#606090" />
          <rect x="13" y="6" width="1" height="1" fill="#383860" />
          <rect x="14" y="6" width="1" height="1" fill="#201830" />
          <rect x="15" y="6" width="1" height="1" fill="#202038" />
          <rect x="0" y="7" width="2" height="1" fill="#201830" />
          <rect x="2" y="7" width="1" height="1" fill="#383860" />
          <rect x="3" y="7" width="1" height="1" fill="#606090" />
          <rect x="4" y="7" width="2" height="1" fill="#201830" />
          <rect x="6" y="7" width="4" height="1" fill="#606090" />
          <rect x="10" y="7" width="2" height="1" fill="#201830" />
          <rect x="12" y="7" width="1" height="1" fill="#606090" />
          <rect x="13" y="7" width="1" height="1" fill="#383860" />
          <rect x="14" y="7" width="2" height="1" fill="#201830" />
          <rect x="0" y="8" width="2" height="1" fill="#201830" />
          <rect x="2" y="8" width="1" height="1" fill="#383860" />
          <rect x="3" y="8" width="1" height="1" fill="#606090" />
          <rect x="4" y="8" width="2" height="1" fill="#f0a0b0" />
          <rect x="6" y="8" width="1" height="1" fill="#606090" />
          <rect x="7" y="8" width="1" height="1" fill="#201830" />
          <rect x="8" y="8" width="3" height="1" fill="#606090" />
          <rect x="11" y="8" width="1" height="1" fill="#f0a0b0" />
          <rect x="12" y="8" width="1" height="1" fill="#606090" />
          <rect x="13" y="8" width="1" height="1" fill="#383860" />
          <rect x="14" y="8" width="2" height="1" fill="#201830" />
          <rect x="0" y="9" width="2" height="1" fill="#201830" />
          <rect x="2" y="9" width="1" height="1" fill="#383860" />
          <rect x="3" y="9" width="10" height="1" fill="#606090" />
          <rect x="13" y="9" width="1" height="1" fill="#383860" />
          <rect x="14" y="9" width="2" height="1" fill="#201830" />
          <rect x="0" y="10" width="3" height="1" fill="#201830" />
          <rect x="3" y="10" width="1" height="1" fill="#383860" />
          <rect x="4" y="10" width="8" height="1" fill="#606090" />
          <rect x="12" y="10" width="1" height="1" fill="#383860" />
          <rect x="13" y="10" width="3" height="1" fill="#201830" />
          <rect x="1" y="11" width="3" height="1" fill="#201830" />
          <rect x="4" y="11" width="8" height="1" fill="#383860" />
          <rect x="12" y="11" width="3" height="1" fill="#201830" />
          <rect x="2" y="12" width="12" height="1" fill="#201830" />
        </g>

        <g class="buddy-breed buddy-breed--tabby">
          <rect x="1" y="0" width="4" height="1" fill="#201830" />
          <rect x="11" y="0" width="4" height="1" fill="#201830" />
          <rect x="1" y="1" width="2" height="1" fill="#201830" />
          <rect x="3" y="1" width="1" height="1" fill="#904040" />
          <rect x="4" y="1" width="2" height="1" fill="#201830" />
          <rect x="10" y="1" width="2" height="1" fill="#201830" />
          <rect x="12" y="1" width="1" height="1" fill="#904040" />
          <rect x="13" y="1" width="2" height="1" fill="#201830" />
          <rect x="15" y="1" width="1" height="1" fill="#502838" />
          <rect x="1" y="2" width="1" height="1" fill="#201830" />
          <rect x="2" y="2" width="1" height="1" fill="#e85860" />
          <rect x="3" y="2" width="1" height="1" fill="#e07020" />
          <rect x="4" y="2" width="1" height="1" fill="#904040" />
          <rect x="5" y="2" width="6" height="1" fill="#201830" />
          <rect x="11" y="2" width="1" height="1" fill="#904040" />
          <rect x="12" y="2" width="1" height="1" fill="#e07020" />
          <rect x="13" y="2" width="1" height="1" fill="#e85860" />
          <rect x="14" y="2" width="2" height="1" fill="#201830" />
          <rect x="1" y="3" width="1" height="1" fill="#201830" />
          <rect x="2" y="3" width="1" height="1" fill="#c83850" />
          <rect x="3" y="3" width="1" height="1" fill="#e85860" />
          <rect x="4" y="3" width="1" height="1" fill="#e07020" />
          <rect x="5" y="3" width="1" height="1" fill="#904040" />
          <rect x="6" y="3" width="4" height="1" fill="#201830" />
          <rect x="10" y="3" width="1" height="1" fill="#904040" />
          <rect x="11" y="3" width="1" height="1" fill="#e07020" />
          <rect x="12" y="3" width="1" height="1" fill="#e85860" />
          <rect x="13" y="3" width="1" height="1" fill="#c83850" />
          <rect x="14" y="3" width="2" height="1" fill="#201830" />
          <rect x="1" y="4" width="1" height="1" fill="#201830" />
          <rect x="2" y="4" width="1" height="1" fill="#c83850" />
          <rect x="3" y="4" width="1" height="1" fill="#e85860" />
          <rect x="4" y="4" width="1" height="1" fill="#904040" />
          <rect x="5" y="4" width="1" height="1" fill="#e07020" />
          <rect x="6" y="4" width="1" height="1" fill="#904040" />
          <rect x="7" y="4" width="1" height="1" fill="#e07020" />
          <rect x="8" y="4" width="2" height="1" fill="#904040" />
          <rect x="10" y="4" width="1" height="1" fill="#e07020" />
          <rect x="11" y="4" width="1" height="1" fill="#904040" />
          <rect x="12" y="4" width="1" height="1" fill="#e85860" />
          <rect x="13" y="4" width="1" height="1" fill="#c83850" />
          <rect x="14" y="4" width="1" height="1" fill="#201830" />
          <rect x="15" y="4" width="1" height="1" fill="#382038" />
          <rect x="1" y="5" width="2" height="1" fill="#201830" />
          <rect x="3" y="5" width="1" height="1" fill="#904040" />
          <rect x="4" y="5" width="1" height="1" fill="#f0b858" />
          <rect x="5" y="5" width="6" height="1" fill="#e07020" />
          <rect x="11" y="5" width="1" height="1" fill="#f0b858" />
          <rect x="12" y="5" width="1" height="1" fill="#904040" />
          <rect x="13" y="5" width="2" height="1" fill="#201830" />
          <rect x="1" y="6" width="1" height="1" fill="#201830" />
          <rect x="2" y="6" width="1" height="1" fill="#904040" />
          <rect x="3" y="6" width="10" height="1" fill="#e07020" />
          <rect x="13" y="6" width="1" height="1" fill="#904040" />
          <rect x="14" y="6" width="1" height="1" fill="#201830" />
          <rect x="15" y="6" width="1" height="1" fill="#382038" />
          <rect x="0" y="7" width="2" height="1" fill="#201830" />
          <rect x="2" y="7" width="1" height="1" fill="#904040" />
          <rect x="3" y="7" width="1" height="1" fill="#e07020" />
          <rect x="4" y="7" width="2" height="1" fill="#201830" />
          <rect x="6" y="7" width="4" height="1" fill="#e07020" />
          <rect x="10" y="7" width="2" height="1" fill="#201830" />
          <rect x="12" y="7" width="1" height="1" fill="#e07020" />
          <rect x="13" y="7" width="1" height="1" fill="#904040" />
          <rect x="14" y="7" width="2" height="1" fill="#201830" />
          <rect x="0" y="8" width="2" height="1" fill="#201830" />
          <rect x="2" y="8" width="1" height="1" fill="#904040" />
          <rect x="3" y="8" width="1" height="1" fill="#e07020" />
          <rect x="4" y="8" width="2" height="1" fill="#f0a0b0" />
          <rect x="6" y="8" width="1" height="1" fill="#f0b858" />
          <rect x="7" y="8" width="2" height="1" fill="#201830" />
          <rect x="9" y="8" width="1" height="1" fill="#f0b858" />
          <rect x="10" y="8" width="2" height="1" fill="#f0a0b0" />
          <rect x="12" y="8" width="1" height="1" fill="#e07020" />
          <rect x="13" y="8" width="1" height="1" fill="#904040" />
          <rect x="14" y="8" width="2" height="1" fill="#201830" />
          <rect x="0" y="9" width="2" height="1" fill="#201830" />
          <rect x="2" y="9" width="1" height="1" fill="#904040" />
          <rect x="3" y="9" width="3" height="1" fill="#e07020" />
          <rect x="6" y="9" width="4" height="1" fill="#f0b858" />
          <rect x="10" y="9" width="3" height="1" fill="#e07020" />
          <rect x="13" y="9" width="1" height="1" fill="#904040" />
          <rect x="14" y="9" width="2" height="1" fill="#201830" />
          <rect x="0" y="10" width="3" height="1" fill="#201830" />
          <rect x="3" y="10" width="1" height="1" fill="#904040" />
          <rect x="4" y="10" width="8" height="1" fill="#e07020" />
          <rect x="12" y="10" width="1" height="1" fill="#904040" />
          <rect x="13" y="10" width="3" height="1" fill="#201830" />
          <rect x="1" y="11" width="3" height="1" fill="#201830" />
          <rect x="4" y="11" width="8" height="1" fill="#904040" />
          <rect x="12" y="11" width="3" height="1" fill="#201830" />
          <rect x="2" y="12" width="12" height="1" fill="#201830" />
        </g>

        <g class="buddy-breed buddy-breed--frost">
          <rect x="1" y="0" width="4" height="1" fill="#201830" />
          <rect x="11" y="0" width="4" height="1" fill="#201830" />
          <rect x="1" y="1" width="2" height="1" fill="#201830" />
          <rect x="3" y="1" width="1" height="1" fill="#d8e0f0" />
          <rect x="4" y="1" width="2" height="1" fill="#201830" />
          <rect x="10" y="1" width="2" height="1" fill="#201830" />
          <rect x="12" y="1" width="1" height="1" fill="#d8e0f0" />
          <rect x="13" y="1" width="3" height="1" fill="#201830" />
          <rect x="1" y="2" width="1" height="1" fill="#201830" />
          <rect x="2" y="2" width="1" height="1" fill="#e85860" />
          <rect x="3" y="2" width="1" height="1" fill="#f8f8f8" />
          <rect x="4" y="2" width="1" height="1" fill="#d8e0f0" />
          <rect x="5" y="2" width="6" height="1" fill="#201830" />
          <rect x="11" y="2" width="1" height="1" fill="#d8e0f0" />
          <rect x="12" y="2" width="1" height="1" fill="#f8f8f8" />
          <rect x="13" y="2" width="1" height="1" fill="#e85860" />
          <rect x="14" y="2" width="2" height="1" fill="#201830" />
          <rect x="1" y="3" width="1" height="1" fill="#201830" />
          <rect x="2" y="3" width="1" height="1" fill="#c83850" />
          <rect x="3" y="3" width="1" height="1" fill="#e85860" />
          <rect x="4" y="3" width="1" height="1" fill="#f8f8f8" />
          <rect x="5" y="3" width="1" height="1" fill="#d8e0f0" />
          <rect x="6" y="3" width="4" height="1" fill="#201830" />
          <rect x="10" y="3" width="1" height="1" fill="#d8e0f0" />
          <rect x="11" y="3" width="1" height="1" fill="#f8f8f8" />
          <rect x="12" y="3" width="1" height="1" fill="#e85860" />
          <rect x="13" y="3" width="1" height="1" fill="#c83850" />
          <rect x="14" y="3" width="2" height="1" fill="#201830" />
          <rect x="1" y="4" width="1" height="1" fill="#201830" />
          <rect x="2" y="4" width="1" height="1" fill="#c83850" />
          <rect x="3" y="4" width="1" height="1" fill="#e85860" />
          <rect x="4" y="4" width="3" height="1" fill="#f8f8f8" />
          <rect x="7" y="4" width="2" height="1" fill="#d8e0f0" />
          <rect x="9" y="4" width="3" height="1" fill="#f8f8f8" />
          <rect x="12" y="4" width="1" height="1" fill="#e85860" />
          <rect x="13" y="4" width="1" height="1" fill="#c83850" />
          <rect x="14" y="4" width="2" height="1" fill="#201830" />
          <rect x="1" y="5" width="2" height="1" fill="#201830" />
          <rect x="3" y="5" width="1" height="1" fill="#d8e0f0" />
          <rect x="4" y="5" width="8" height="1" fill="#f8f8f8" />
          <rect x="12" y="5" width="1" height="1" fill="#d8e0f0" />
          <rect x="13" y="5" width="2" height="1" fill="#201830" />
          <rect x="1" y="6" width="1" height="1" fill="#201830" />
          <rect x="2" y="6" width="4" height="1" fill="#d8e0f0" />
          <rect x="6" y="6" width="4" height="1" fill="#f8f8f8" />
          <rect x="10" y="6" width="4" height="1" fill="#d8e0f0" />
          <rect x="14" y="6" width="1" height="1" fill="#201830" />
          <rect x="15" y="6" width="1" height="1" fill="#404058" />
          <rect x="0" y="7" width="2" height="1" fill="#201830" />
          <rect x="2" y="7" width="1" height="1" fill="#d8e0f0" />
          <rect x="3" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="4" y="7" width="1" height="1" fill="#201830" />
          <rect x="5" y="7" width="5" height="1" fill="#f8f8f8" />
          <rect x="10" y="7" width="2" height="1" fill="#201830" />
          <rect x="12" y="7" width="1" height="1" fill="#f8f8f8" />
          <rect x="13" y="7" width="1" height="1" fill="#d8e0f0" />
          <rect x="14" y="7" width="2" height="1" fill="#201830" />
          <rect x="0" y="8" width="2" height="1" fill="#201830" />
          <rect x="2" y="8" width="1" height="1" fill="#d8e0f0" />
          <rect x="3" y="8" width="1" height="1" fill="#f8f8f8" />
          <rect x="4" y="8" width="2" height="1" fill="#f0a0b0" />
          <rect x="6" y="8" width="1" height="1" fill="#f8f8f8" />
          <rect x="7" y="8" width="2" height="1" fill="#201830" />
          <rect x="9" y="8" width="2" height="1" fill="#f8f8f8" />
          <rect x="11" y="8" width="1" height="1" fill="#f0a0b0" />
          <rect x="12" y="8" width="1" height="1" fill="#f8f8f8" />
          <rect x="13" y="8" width="1" height="1" fill="#d8e0f0" />
          <rect x="14" y="8" width="2" height="1" fill="#201830" />
          <rect x="0" y="9" width="2" height="1" fill="#201830" />
          <rect x="2" y="9" width="1" height="1" fill="#d8e0f0" />
          <rect x="3" y="9" width="10" height="1" fill="#f8f8f8" />
          <rect x="13" y="9" width="1" height="1" fill="#d8e0f0" />
          <rect x="14" y="9" width="2" height="1" fill="#201830" />
          <rect x="0" y="10" width="3" height="1" fill="#201830" />
          <rect x="3" y="10" width="1" height="1" fill="#d8e0f0" />
          <rect x="4" y="10" width="8" height="1" fill="#f8f8f8" />
          <rect x="12" y="10" width="1" height="1" fill="#d8e0f0" />
          <rect x="13" y="10" width="3" height="1" fill="#201830" />
          <rect x="1" y="11" width="3" height="1" fill="#201830" />
          <rect x="4" y="11" width="8" height="1" fill="#d8e0f0" />
          <rect x="12" y="11" width="3" height="1" fill="#201830" />
          <rect x="2" y="12" width="12" height="1" fill="#201830" />
        </g>

        <g class="buddy-breed buddy-breed--siamese">
          <rect x="1" y="0" width="4" height="1" fill="#201830" />
          <rect x="11" y="0" width="4" height="1" fill="#201830" />
          <rect x="1" y="1" width="2" height="1" fill="#201830" />
          <rect x="3" y="1" width="1" height="1" fill="#904040" />
          <rect x="4" y="1" width="2" height="1" fill="#201830" />
          <rect x="10" y="1" width="2" height="1" fill="#201830" />
          <rect x="12" y="1" width="1" height="1" fill="#904040" />
          <rect x="13" y="1" width="3" height="1" fill="#201830" />
          <rect x="1" y="2" width="1" height="1" fill="#201830" />
          <rect x="2" y="2" width="1" height="1" fill="#e85860" />
          <rect x="3" y="2" width="1" height="1" fill="#d07878" />
          <rect x="4" y="2" width="1" height="1" fill="#904040" />
          <rect x="5" y="2" width="6" height="1" fill="#201830" />
          <rect x="11" y="2" width="1" height="1" fill="#904040" />
          <rect x="12" y="2" width="1" height="1" fill="#d07878" />
          <rect x="13" y="2" width="1" height="1" fill="#e85860" />
          <rect x="14" y="2" width="2" height="1" fill="#201830" />
          <rect x="1" y="3" width="1" height="1" fill="#201830" />
          <rect x="2" y="3" width="1" height="1" fill="#c83850" />
          <rect x="3" y="3" width="1" height="1" fill="#e85860" />
          <rect x="4" y="3" width="1" height="1" fill="#d07878" />
          <rect x="5" y="3" width="1" height="1" fill="#904040" />
          <rect x="6" y="3" width="4" height="1" fill="#201830" />
          <rect x="10" y="3" width="1" height="1" fill="#904040" />
          <rect x="11" y="3" width="1" height="1" fill="#d07878" />
          <rect x="12" y="3" width="1" height="1" fill="#e85860" />
          <rect x="13" y="3" width="1" height="1" fill="#c83850" />
          <rect x="14" y="3" width="2" height="1" fill="#201830" />
          <rect x="1" y="4" width="1" height="1" fill="#201830" />
          <rect x="2" y="4" width="1" height="1" fill="#c83850" />
          <rect x="3" y="4" width="1" height="1" fill="#e85860" />
          <rect x="4" y="4" width="8" height="1" fill="#f8d0b8" />
          <rect x="12" y="4" width="1" height="1" fill="#e85860" />
          <rect x="13" y="4" width="1" height="1" fill="#c83850" />
          <rect x="14" y="4" width="2" height="1" fill="#201830" />
          <rect x="1" y="5" width="2" height="1" fill="#201830" />
          <rect x="3" y="5" width="1" height="1" fill="#e8b890" />
          <rect x="4" y="5" width="8" height="1" fill="#f8d0b8" />
          <rect x="12" y="5" width="1" height="1" fill="#e8b890" />
          <rect x="13" y="5" width="2" height="1" fill="#201830" />
          <rect x="1" y="6" width="1" height="1" fill="#201830" />
          <rect x="2" y="6" width="4" height="1" fill="#e8b890" />
          <rect x="6" y="6" width="4" height="1" fill="#f8d0b8" />
          <rect x="10" y="6" width="4" height="1" fill="#e8b890" />
          <rect x="14" y="6" width="2" height="1" fill="#201830" />
          <rect x="0" y="7" width="2" height="1" fill="#201830" />
          <rect x="2" y="7" width="1" height="1" fill="#e8b890" />
          <rect x="3" y="7" width="1" height="1" fill="#f8d0b8" />
          <rect x="4" y="7" width="2" height="1" fill="#201830" />
          <rect x="6" y="7" width="4" height="1" fill="#904040" />
          <rect x="10" y="7" width="2" height="1" fill="#201830" />
          <rect x="12" y="7" width="1" height="1" fill="#f8d0b8" />
          <rect x="13" y="7" width="1" height="1" fill="#e8b890" />
          <rect x="14" y="7" width="2" height="1" fill="#201830" />
          <rect x="0" y="8" width="2" height="1" fill="#201830" />
          <rect x="2" y="8" width="1" height="1" fill="#e8b890" />
          <rect x="3" y="8" width="1" height="1" fill="#f8d0b8" />
          <rect x="4" y="8" width="2" height="1" fill="#f0a0b0" />
          <rect x="6" y="8" width="1" height="1" fill="#904040" />
          <rect x="7" y="8" width="2" height="1" fill="#201830" />
          <rect x="9" y="8" width="2" height="1" fill="#904040" />
          <rect x="11" y="8" width="1" height="1" fill="#f0a0b0" />
          <rect x="12" y="8" width="1" height="1" fill="#f8d0b8" />
          <rect x="13" y="8" width="1" height="1" fill="#e8b890" />
          <rect x="14" y="8" width="2" height="1" fill="#201830" />
          <rect x="0" y="9" width="2" height="1" fill="#201830" />
          <rect x="2" y="9" width="1" height="1" fill="#e8b890" />
          <rect x="3" y="9" width="3" height="1" fill="#f8d0b8" />
          <rect x="6" y="9" width="4" height="1" fill="#904040" />
          <rect x="10" y="9" width="3" height="1" fill="#f8d0b8" />
          <rect x="13" y="9" width="1" height="1" fill="#e8b890" />
          <rect x="14" y="9" width="2" height="1" fill="#201830" />
          <rect x="0" y="10" width="3" height="1" fill="#201830" />
          <rect x="3" y="10" width="1" height="1" fill="#e8b890" />
          <rect x="4" y="10" width="8" height="1" fill="#f8d0b8" />
          <rect x="12" y="10" width="1" height="1" fill="#e8b890" />
          <rect x="13" y="10" width="3" height="1" fill="#201830" />
          <rect x="1" y="11" width="3" height="1" fill="#201830" />
          <rect x="4" y="11" width="8" height="1" fill="#e8b890" />
          <rect x="12" y="11" width="3" height="1" fill="#201830" />
          <rect x="2" y="12" width="12" height="1" fill="#201830" />
        </g>

        <g class="buddy-breed buddy-breed--cocoa">
          <rect x="1" y="0" width="4" height="1" fill="#201830" />
          <rect x="11" y="0" width="4" height="1" fill="#201830" />
          <rect x="1" y="1" width="2" height="1" fill="#201830" />
          <rect x="3" y="1" width="1" height="1" fill="#602838" />
          <rect x="4" y="1" width="2" height="1" fill="#201830" />
          <rect x="10" y="1" width="2" height="1" fill="#201830" />
          <rect x="12" y="1" width="1" height="1" fill="#602838" />
          <rect x="13" y="1" width="3" height="1" fill="#201830" />
          <rect x="1" y="2" width="1" height="1" fill="#201830" />
          <rect x="2" y="2" width="1" height="1" fill="#e85860" />
          <rect x="3" y="2" width="1" height="1" fill="#904040" />
          <rect x="4" y="2" width="1" height="1" fill="#602838" />
          <rect x="5" y="2" width="6" height="1" fill="#201830" />
          <rect x="11" y="2" width="1" height="1" fill="#602838" />
          <rect x="12" y="2" width="1" height="1" fill="#904040" />
          <rect x="13" y="2" width="1" height="1" fill="#e85860" />
          <rect x="14" y="2" width="1" height="1" fill="#201830" />
          <rect x="15" y="2" width="1" height="1" fill="#402038" />
          <rect x="1" y="3" width="1" height="1" fill="#201830" />
          <rect x="2" y="3" width="1" height="1" fill="#c83850" />
          <rect x="3" y="3" width="1" height="1" fill="#e85860" />
          <rect x="4" y="3" width="1" height="1" fill="#904040" />
          <rect x="5" y="3" width="1" height="1" fill="#602838" />
          <rect x="6" y="3" width="4" height="1" fill="#201830" />
          <rect x="10" y="3" width="1" height="1" fill="#602838" />
          <rect x="11" y="3" width="1" height="1" fill="#904040" />
          <rect x="12" y="3" width="1" height="1" fill="#e85860" />
          <rect x="13" y="3" width="1" height="1" fill="#c83850" />
          <rect x="14" y="3" width="1" height="1" fill="#201830" />
          <rect x="15" y="3" width="1" height="1" fill="#402038" />
          <rect x="1" y="4" width="1" height="1" fill="#201830" />
          <rect x="2" y="4" width="1" height="1" fill="#c83850" />
          <rect x="3" y="4" width="1" height="1" fill="#e85860" />
          <rect x="4" y="4" width="1" height="1" fill="#602838" />
          <rect x="5" y="4" width="6" height="1" fill="#904040" />
          <rect x="11" y="4" width="2" height="1" fill="#602838" />
          <rect x="13" y="4" width="1" height="1" fill="#c83850" />
          <rect x="14" y="4" width="1" height="1" fill="#201830" />
          <rect x="15" y="4" width="1" height="1" fill="#402038" />
          <rect x="1" y="5" width="2" height="1" fill="#201830" />
          <rect x="3" y="5" width="3" height="1" fill="#602838" />
          <rect x="6" y="5" width="4" height="1" fill="#904040" />
          <rect x="10" y="5" width="3" height="1" fill="#602838" />
          <rect x="13" y="5" width="2" height="1" fill="#201830" />
          <rect x="1" y="6" width="1" height="1" fill="#201830" />
          <rect x="2" y="6" width="1" height="1" fill="#602838" />
          <rect x="3" y="6" width="10" height="1" fill="#904040" />
          <rect x="13" y="6" width="1" height="1" fill="#602838" />
          <rect x="14" y="6" width="1" height="1" fill="#201830" />
          <rect x="15" y="6" width="1" height="1" fill="#281830" />
          <rect x="0" y="7" width="2" height="1" fill="#201830" />
          <rect x="2" y="7" width="1" height="1" fill="#602838" />
          <rect x="3" y="7" width="1" height="1" fill="#904040" />
          <rect x="4" y="7" width="2" height="1" fill="#201830" />
          <rect x="6" y="7" width="4" height="1" fill="#904040" />
          <rect x="10" y="7" width="2" height="1" fill="#201830" />
          <rect x="12" y="7" width="1" height="1" fill="#904040" />
          <rect x="13" y="7" width="1" height="1" fill="#602838" />
          <rect x="14" y="7" width="2" height="1" fill="#201830" />
          <rect x="0" y="8" width="2" height="1" fill="#201830" />
          <rect x="2" y="8" width="1" height="1" fill="#602838" />
          <rect x="3" y="8" width="1" height="1" fill="#904040" />
          <rect x="4" y="8" width="2" height="1" fill="#f0a0b0" />
          <rect x="6" y="8" width="1" height="1" fill="#904040" />
          <rect x="7" y="8" width="2" height="1" fill="#201830" />
          <rect x="9" y="8" width="2" height="1" fill="#904040" />
          <rect x="11" y="8" width="1" height="1" fill="#f0a0b0" />
          <rect x="12" y="8" width="1" height="1" fill="#904040" />
          <rect x="13" y="8" width="1" height="1" fill="#602838" />
          <rect x="14" y="8" width="2" height="1" fill="#201830" />
          <rect x="0" y="9" width="2" height="1" fill="#201830" />
          <rect x="2" y="9" width="1" height="1" fill="#602838" />
          <rect x="3" y="9" width="10" height="1" fill="#904040" />
          <rect x="13" y="9" width="1" height="1" fill="#602838" />
          <rect x="14" y="9" width="2" height="1" fill="#201830" />
          <rect x="0" y="10" width="3" height="1" fill="#201830" />
          <rect x="3" y="10" width="1" height="1" fill="#602838" />
          <rect x="4" y="10" width="8" height="1" fill="#904040" />
          <rect x="12" y="10" width="1" height="1" fill="#602838" />
          <rect x="13" y="10" width="3" height="1" fill="#201830" />
          <rect x="1" y="11" width="3" height="1" fill="#201830" />
          <rect x="4" y="11" width="8" height="1" fill="#602838" />
          <rect x="12" y="11" width="3" height="1" fill="#201830" />
          <rect x="2" y="12" width="12" height="1" fill="#201830" />
        </g>
      </svg>
    </div>
  `,
  styles: `
    .pixel-buddy-wrap {
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
      --buddy-speech-border: #e87018;
      --buddy-speech-shadow: #a84018;

      position: relative;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      width: var(--buddy-size, 64px);
      animation: pixel-bob 2.4s ease-in-out infinite;
    }

    .buddy-breed {
      display: none;
    }

    .pixel-buddy--breed-gray .buddy-breed--gray,
    .pixel-buddy--breed-orange .buddy-breed--orange,
    .pixel-buddy--breed-ginger .buddy-breed--ginger,
    .pixel-buddy--breed-white .buddy-breed--white,
    .pixel-buddy--breed-dark .buddy-breed--dark,
    .pixel-buddy--breed-patch .buddy-breed--patch,
    .pixel-buddy--breed-cream .buddy-breed--cream,
    .pixel-buddy--breed-brown .buddy-breed--brown,
    .pixel-buddy--breed-slate .buddy-breed--slate,
    .pixel-buddy--breed-tabby .buddy-breed--tabby,
    .pixel-buddy--breed-frost .buddy-breed--frost,
    .pixel-buddy--breed-siamese .buddy-breed--siamese,
    .pixel-buddy--breed-cocoa .buddy-breed--cocoa {
      display: block;
    }

    .pixel-buddy--breed-gray {
      --buddy-speech-border: #98a0c8;
      --buddy-speech-shadow: #7888b0;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-orange {
      --buddy-speech-border: #e87018;
      --buddy-speech-shadow: #a84018;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-ginger {
      --buddy-speech-border: #e8b048;
      --buddy-speech-shadow: #e08828;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-white {
      --buddy-speech-border: #cbd5e1;
      --buddy-speech-shadow: #94a3b8;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-dark {
      --buddy-speech-border: #585888;
      --buddy-speech-shadow: #404870;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-patch {
      --buddy-speech-border: #a0b0d0;
      --buddy-speech-shadow: #6870a8;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-cream {
      --buddy-speech-border: #f0c8a0;
      --buddy-speech-shadow: #e0b080;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-brown {
      --buddy-speech-border: #884040;
      --buddy-speech-shadow: #682828;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-slate {
      --buddy-speech-border: #606090;
      --buddy-speech-shadow: #383860;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-tabby {
      --buddy-speech-border: #e07020;
      --buddy-speech-shadow: #904040;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-frost {
      --buddy-speech-border: #d8e0f0;
      --buddy-speech-shadow: #94a3b8;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-siamese {
      --buddy-speech-border: #f8d0b8;
      --buddy-speech-shadow: #e8b890;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }
    .pixel-buddy--breed-cocoa {
      --buddy-speech-border: #904040;
      --buddy-speech-shadow: #602838;
      --buddy-drop-shadow: rgb(32 24 64 / 0.35);
    }

    .pixel-buddy--variant-success {
      --buddy-speech-border: #34d399;
      --buddy-speech-shadow: #059669;
    }
    .pixel-buddy--variant-warning {
      --buddy-speech-border: #fbbf24;
      --buddy-speech-shadow: #d97706;
    }
    .pixel-buddy--variant-danger {
      --buddy-speech-border: #f87171;
      --buddy-speech-shadow: #dc2626;
    }
    .pixel-buddy--variant-celebrate {
      --buddy-speech-border: #a78bfa;
      --buddy-speech-shadow: #7c3aed;
    }

    .pixel-buddy-svg {
      width: var(--buddy-size, 64px);
      height: calc(var(--buddy-size, 64px) * 0.8125);
      image-rendering: pixelated;
      filter: drop-shadow(0 3px 0 var(--buddy-drop-shadow));
    }

    .pixel-buddy--wave {
      animation: pixel-bob 1.2s ease-in-out infinite;
    }

    .pixel-buddy--sad {
      animation: pixel-bob-slow 3s ease-in-out infinite;
      filter: saturate(0.8);
    }

    .pixel-buddy--excited {
      animation: pixel-bounce 0.8s ease-in-out infinite;
    }

    .pixel-speech {
      position: relative;
      margin-bottom: 0.5rem;
      max-width: 12rem;
      padding: 0.45rem 0.65rem;
      border: 2px solid var(--buddy-speech-border);
      background: #0f1729;
      box-shadow: 3px 3px 0 var(--buddy-speech-shadow);
      color: #cbd5e1;
      font-size: 0.7rem;
      line-height: 1.35;
      text-align: center;
    }

    .pixel-speech::after {
      content: '';
      position: absolute;
      bottom: -6px;
      left: 50%;
      width: 8px;
      height: 8px;
      margin-left: -4px;
      background: #0f1729;
      border-right: 2px solid var(--buddy-speech-border);
      border-bottom: 2px solid var(--buddy-speech-border);
      transform: rotate(45deg);
    }

    .pixel-speech--pop {
      animation: pixel-pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    @keyframes pixel-bob {
      0%,
      100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-5px);
      }
    }

    @keyframes pixel-bob-slow {
      0%,
      100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-3px);
      }
    }

    @keyframes pixel-bounce {
      0%,
      100% {
        transform: translateY(0) scale(1);
      }
      30% {
        transform: translateY(-8px) scale(1.06);
      }
      50% {
        transform: translateY(-4px) scale(0.98);
      }
    }

    @keyframes pixel-pop {
      from {
        opacity: 0;
        transform: scale(0.85) translateY(4px);
      }
      to {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }
  `,
})
export class PixelBuddyComponent {
  private readonly subby = inject(SubbyService);

  readonly mood = input<SubbyMood | null>(null);
  readonly variant = input<SubbyVariant | null>(null);
  readonly breed = input<SubbyBreed | null>(null);
  readonly speech = input<string | null | undefined>(undefined);
  readonly size = input(64);
  readonly animateSpeech = input(true);
  readonly sync = input(false, { transform: booleanAttribute });

  readonly speechPop = signal(false);

  readonly displayMood = computed(() =>
    this.sync() ? this.subby.state().mood : (this.mood() ?? 'happy'),
  );

  readonly displayVariant = computed(() =>
    this.sync() ? this.subby.state().variant : (this.variant() ?? 'default'),
  );

  readonly displayBreed = computed(() =>
    this.sync() ? this.subby.state().breed : (this.breed() ?? 'orange'),
  );

  readonly displaySpeech = computed(() => {
    if (this.sync()) return this.subby.state().speech;
    const s = this.speech();
    return s === undefined ? null : s;
  });

  constructor() {
    effect(() => {
      if (this.sync()) {
        void this.subby.state().tick;
      } else if (this.animateSpeech()) {
        void this.displaySpeech();
      } else {
        return;
      }
      this.speechPop.set(false);
      requestAnimationFrame(() => this.speechPop.set(true));
    });
  }
}
