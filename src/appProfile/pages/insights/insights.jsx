import './insights.css';

import numeral from 'numeral';
import {useContextSelector} from 'use-context-selector';

import {CompanyHeader} from '../../components/companyHeader/companyHeader.jsx';
import {InsightsBlock} from '../../components/insights/insightsBlock.jsx';
import {VIEW_INSIGHTS} from '../../constants/views.js';
import {Context} from '../../ContextWrapper.js';

export function Insights() {
  const company = useContextSelector(Context, (c) => c.company);
  const {insights, recentFunding, recentFundingCurrency} = company;

  const assessmentList = [
    {
      key: 'High spending power',
      value: Boolean(insights?.highSpendingPower),
    },
  ];
  const recentUpdatesList = [
    {
      key: `Share capital injection/new funding: approx. ${recentFundingCurrency} ${numeral(recentFunding).format('0,0')}`,
      value: Boolean(recentFunding),
    },
  ];
  const atGlanceList = [
    {
      key: 'Operates in multiple countries',
      value: Boolean(insights?.multipleCountries),
    },
    {
      key: 'The company has corporate shareholder(s) or more than 20 individual shareholders',
      value: Boolean(insights?.corporateOrMoreThan20Shareholders),
    },
    {
      key: 'The company is owned by individual shareholder(s), it has no corporate shareholder.',
      value: Boolean(insights?.individualShareholder),
    },
    {
      key: 'The company has a sophisticated ownership structure and may be part of a large corporate group',
      value: Boolean(insights?.sophisticatedOwnershipStructure),
    },
    {
      key: `The company's annual budgeting is likely to take place between ${insights?.budgetingPeriod}`,
      value: Boolean(insights?.budgetingPeriod),
    },
  ];

  return (
    <div>
      <CompanyHeader company={company} view={VIEW_INSIGHTS} />
      <div className={'insights-block-list'}>
        <InsightsBlock title={'Signals'} subtitle={"The Grid's assessment"} points={assessmentList} />
        <InsightsBlock subtitle={'Recent Updates'} points={recentUpdatesList} />
        <InsightsBlock subtitle={'At a glance'} points={atGlanceList} />
      </div>
    </div>
  );
}
