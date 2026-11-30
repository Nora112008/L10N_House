function prepareDescription(description){
    let regex = /L10N House/gmi;
    return description.replace(regex, `<span class="fw-medium"><span class="firstColor">L10N</span> <span class="secondColor">House</span></span>`);
}

function openPopup(popupName){
    $("body").css('overflow-y', 'hidden');
    $(`.popup[data-popup-name = "${popupName}"]`).fadeIn(1000, function(){
        if(popupName == 'languages'){
            $(this).find('.box').addClass('show');
        }
    });
}
function closePopup(popupName){
    $("body").css('overflow-y', 'auto');
    let $popup = $(`.popup[data-popup-name = "${popupName}"]`);

        if(popupName == 'languages'){
            $popup.find('.box').removeClass('show');
            $popup.delay(500).fadeOut(1000);
        }else{
            $popup.fadeOut(1000);
        }
}

function preparePoints(points){
    let lis = ``;
        
        for(let point of points){
            lis += `
            <li>${point}</li>
            `;
        }

    return lis;
}

function prepareSectionsOfService(sections){
    let sectionsEle = ``;

    let i = 0;

    for(let section of sections){
        
        sectionsEle += `
        <section class="${(i != 0) ? 'mt-4' : ''}">
                <h5>${section.title}</h5>
                <ol>
                    ${preparePoints(section.points)}
                </ol>
            </section>
        `;
        i++;
    }

    return sectionsEle;
}

function showService(serviceIndex){
    let service = services[serviceIndex];


    $(`.popup[data-popup-name = "service"] .box .body`).html(`
        <h4 class="mb-5 secondColor text-center fw-bold">${service.title}</h4>
            <div class="row mb-4">
                <div class="col-lg-6">
                    <div class="item">
                        <p>${prepareDescription(service.description)}</p>
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="item">
                        <img src="./image/${service.img}" class="img-fluid rounded-3" alt="">
                    </div>
                </div>
            </div>
            ${prepareSectionsOfService(service.sections)}
        `);


    openPopup('service');
}

function prepareLanguages(languages){
    let lis = ``;
        
        for(let language of languages){
            lis += `
            <li><i class="fa-regular fa-circle-dot"></i>${language}</li>
            `;
        }

    return lis;
}