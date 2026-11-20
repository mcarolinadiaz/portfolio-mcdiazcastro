import { computed, inject, Service } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslateService } from '@ngx-translate/core';
import { DateRange, DateRangeLabels, formatDateRange } from '../utils/date-range';
import { LANGUAGE_LOCALE, LanguageService } from './language-service';

export const DATE_RANGE_KEYS = {
  TO: 'COMMON.RANGE_TO',
  TO_PRESENT: 'COMMON.TO_PRESENT',
} as const;

@Service()
export class DateRangeFormatter {
  private readonly languageService = inject(LanguageService);
  private readonly translations = toSignal(
    inject(TranslateService).stream([DATE_RANGE_KEYS.TO, DATE_RANGE_KEYS.TO_PRESENT]),
  );

  readonly format = computed(() => {
    const locale = LANGUAGE_LOCALE[this.languageService.activeLanguage()];
    const translations = this.translations() ?? {};
    const labels: DateRangeLabels = {
      to: translations[DATE_RANGE_KEYS.TO] ?? DATE_RANGE_KEYS.TO,
      toPresent: translations[DATE_RANGE_KEYS.TO_PRESENT] ?? DATE_RANGE_KEYS.TO_PRESENT,
    };
    return (range: DateRange): string => formatDateRange(range, locale, labels);
  });
}
